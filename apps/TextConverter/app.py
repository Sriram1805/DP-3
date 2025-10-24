from flask import Flask, request, Response, send_from_directory
import pytesseract
import cv2
import numpy as np
import io
import html
import re
import os

app = Flask(__name__)

# Serve static files (CSS, JS)
@app.route('/static/<path:filename>')
def static_files(filename):
    return send_from_directory('static', filename)

def load_html(text=""):
    with open("TC.html", "r", encoding="utf-8") as f:
        html_content = f.read()

    escaped_text = html.escape(text)
    pattern = re.compile(r'(<textarea[^>]*>)(.*?)(</textarea>)', re.DOTALL)

    def replacer(match):
        return match.group(1) + escaped_text + match.group(3)

    html_content = pattern.sub(replacer, html_content)

    # Fix CSS/JS paths for static serving
    html_content = html_content.replace('href="./static/TC.css"', 'href="/static/TC.css"')
    html_content = html_content.replace('src="./static/TC.js"', 'src="/static/TC.js"')

    return html_content

@app.route("/", methods=["GET", "POST"])
def home():
    extracted_text = ""
    if request.method == "POST":
        if "image" not in request.files:
            extracted_text = "No file selected"
        else:
            file = request.files["image"]
            if file.filename == "":
                extracted_text = "No file selected"
            else:
                try:
                    in_memory_file = io.BytesIO()
                    file.save(in_memory_file)
                    in_memory_file.seek(0)
                    file_bytes = np.frombuffer(in_memory_file.read(), dtype=np.uint8)
                    img = cv2.imdecode(file_bytes, cv2.IMREAD_COLOR)
                    if img is None:
                        raise ValueError("Could not decode image")

                    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
                    scale_percent = 150
                    width = int(gray.shape[1] * scale_percent / 100)
                    height = int(gray.shape[0] * scale_percent / 100)
                    gray = cv2.resize(gray, (width, height), interpolation=cv2.INTER_LINEAR)
                    thresh = cv2.threshold(gray, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)[1]

                    extracted_text = pytesseract.image_to_string(thresh, config='--psm 6')
                    if not extracted_text.strip():
                        extracted_text = "No text detected in image."
                except Exception as e:
                    extracted_text = f"Error processing image: {str(e)}"
    return Response(load_html(extracted_text), mimetype="text/html")


if __name__ == "__main__":
    # Adjust this path if needed:
    pytesseract.pytesseract.tesseract_cmd = r"C:\Program Files\Tesseract-OCR\tesseract.exe"
    app.run(debug=True)
