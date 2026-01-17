const cardArray = [
  "Hello",
  "Programming",
  "Code",
  "Town",
  "Country",
  "Testing",
  "Youtube",
  "Linkedin",
  "Twitter",
  "Github",
  "Leetcode",
  "Internet",
  "Python",
  "Scala",
  "Destructuring",
  "Paradigm",


];
let btn = document.querySelector(".btn");
let input = document.querySelector("input");
let cardsContainer = document.querySelector(".cards");
let pCard = cardsContainer.querySelector("p");
let time = document.querySelector(".time");
let spanTime = time.querySelector("span");
let score = document.querySelector(".score");
let spanScore = score.querySelector("span");
let gameOver = document.querySelector(".over");
let gameWin = document.querySelector(".win");
let word = document.querySelector(".word");
let check = true;
let counter =1;
let timer = parseInt(spanTime.textContent);
function setAndCheck(round = 1) {
  spanTime.textContent = timer;
  word.textContent = cardArray[Math.floor(Math.random() * cardArray.length)];

  let clearIn = setInterval(function () {
    spanTime.textContent--;
    if (spanTime.textContent <= 0) {
      clearInterval(clearIn);
    }
  }, 1000);

  let setClean = setTimeout(function () {
    if (check === true && counter < 4) {
      if (input.value.toLowerCase() === word.textContent.toLowerCase() && counter < 3) {
        counter++;
        check = true;
        spanScore.textContent = Number(spanScore.textContent) + 10;
        input.value = "";
        if (round < 3) {
          setAndCheck(round + 1);
        }
      } else if (input.value.toLowerCase() === word.textContent.toLowerCase() && counter >= 3) {
        spanScore.textContent = Number(spanScore.textContent) + 10;
        counter++;
        gameWin.style.display = "block";
      } else if (input.value.toLowerCase() !== word.textContent.toLowerCase()) {
        check = false;
        gameOver.style.display = "block";
      }
    } else {
      clearTimeout(setClean);
    }
  }, timer * 1000);
}

btn.addEventListener("click",function () {
  btn.style.display = "none";
  pCard.style.display = "none";
  word.style.display = "block";
  input.focus()
  for (let i = 0; i < cardArray.length; i++) {
    let card = document.createElement("div");
    card.className = "card";
    card.textContent = cardArray[i];
    cardsContainer.appendChild(card);
  }

  setAndCheck();
});

