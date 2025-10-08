let container = document.querySelector(".container");
let game = document.querySelector(".game");
let box = document.querySelectorAll(".box");
let resetbtn = document.querySelector(".reset");
let winnermsg = document.querySelector("#winnermsg");
let turnX = true;
let radiobtn1 = document.querySelector("#radiobtn1");
let radiobtn2 = document.querySelector("#radiobtn2");
let count = 0;

let winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];
for (let i = 0; i < box.length; i++) {
  box[i].addEventListener("click", () => {
    if (turnX === true) {
      box[i].style.color = "#432818";
      box[i].innerText = "X";
      radiobtn1.checked = true;
      turnX = false;
      count++;
      console.log(`Count is ${count}`);
    } else {
      box[i].style.color = "#99582a";
      box[i].innerText = "O";
      radiobtn2.checked = true;
      turnX = true;
      count++;
      console.log(`Count is ${count}`);
    }
    box[i].disabled = true;
    checkWinner();
    // if (count === 9) {
    //   winnermsg.innerText = "Oops, Game Drawn";
    //   count = 0;
    // }
  });
}
const checkWinner = () => {
  for (let pattern of winPatterns) {
    let one = box[pattern[0]].innerText;
    let two = box[pattern[1]].innerText;
    let three = box[pattern[2]].innerText;

    if (one != "" && two != "" && three != "") {
      if (one === two && two === three) {
        console.log("Winner is", one);
        for (let i of box) {
          i.disabled = true;
        }
        winnermsg.innerText = `Congrats, Winner is ${one}`;
        count = 0;
      } else if (count === 9) {
        winnermsg.innerText = "Oops, Game Drawn";
        count = 0;
        for (let i of box) {
          i.disabled = true;
        }
      }
    }
  }
};
for (let i of box) {
  resetbtn.addEventListener("click", () => {
    i.disabled = false;
    i.innerText = "";
  });
}
resetbtn.addEventListener("click", () => {
  winnermsg.innerText = "";
  radiobtn1.checked = false;
  radiobtn2.checked = false;
});
