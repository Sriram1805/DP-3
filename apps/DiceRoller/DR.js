function rollDice() {
  const player1 = document.getElementById("player1").value || "Player 1";
  const player2 = document.getElementById("player2").value || "Player 2";

  document.getElementById("name1").textContent = player1;
  document.getElementById("name2").textContent = player2;

  const roll1 = Math.floor(Math.random() * 6) + 1;
  const roll2 = Math.floor(Math.random() * 6) + 1;

  document.getElementById("dice1").src = `https://upload.wikimedia.org/wikipedia/commons/${getDiceImage(roll1)}`;
  document.getElementById("dice2").src = `https://upload.wikimedia.org/wikipedia/commons/${getDiceImage(roll2)}`;

  let result = "";
  if (roll1 > roll2) {
    result = `${player1} wins! 🎉`;
  } else if (roll2 > roll1) {
    result = `${player2} wins! 🎉`;
  } else {
    result = `It's a draw! 🎲`;
  }

  document.getElementById("result-text").textContent = result;
}

function getDiceImage(number) {
  const images = {
    1: "2/2c/Alea_1.png",
    2: "8/8d/Alea_2.png",
    3: "2/2f/Alea_3.png",
    4: "8/8d/Alea_4.png",
    5: "5/55/Alea_5.png",
    6: "f/f4/Alea_6.png"
  };
  return images[number];
}
