let gameSeq = [];
let userSeq = [];

let btns = ["red", "yellow", "blue", "green"];

let start = false;
let level = 0;
let h2 = document.querySelector("h2");
let startbtn = document.querySelector(".startBtn");
startbtn.addEventListener("click", function () {
  // document.addEventListener("keypress", function () {
  if (start == false) {
    console.log("game started");
    start = true;
    levelUp();
  }
});

function gameFlash(btn) {
  btn.classList.add("flash");
  setTimeout(function () {
    btn.classList.remove("flash");
  }, 250);
}
function userFlash(btn) {
  btn.classList.add("userflash");
  setTimeout(function () {
    btn.classList.remove("userflash");
  }, 250);
}
function levelUp() {
  userSeq = [];
  level++;
  h2.innerText = `level ${level}`;

  //   rendame choice button
  let ranidx = Math.floor(Math.random() * 3);
  let rancolor = btns[ranidx];
  let ranbtn = document.querySelector(`.${rancolor}`);
  // console.log(ranidx);
  // console.log(rancolor);
  // console.log(ranbtn);
  gameSeq.push(rancolor);
  console.log(gameSeq);
  gameFlash(ranbtn);
}
function checkAns(idx) {
  if (userSeq[idx] === gameSeq[idx]) {
    if (userSeq.length === gameSeq.length) {
      setTimeout(levelUp, 1000);
    }
  } else {
    h2.innerHTML = `game over! <b> your score is ${level} <br>
    press again start`;
    document.querySelector("body").style.backgroundColor = "red";
    setTimeout(function () {
      document.querySelector("body").style.backgroundColor = "aqua";
    }, 150);
    Reset();
  }
}
function btnpress() {
  startbtn.innerText = "game runing";
  let btn = this;
  userFlash(btn);
  let userColor = btn.getAttribute("id");
  userSeq.push(userColor);
  checkAns(userSeq.length - 1);
}
let allbtns = document.querySelectorAll(".btn");
for (btn of allbtns) {
  btn.addEventListener("click", btnpress);
}
function Reset() {
  start = false;
  gameSeq = [];
  userSeq = [];
  level = 0;
  startbtn.innerText = "again start";
}
