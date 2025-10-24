const characters = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
  "l",
  "m",
  "n",
  "o",
  "p",
  "q",
  "r",
  "s",
  "t",
  "u",
  "v",
  "w",
  "x",
  "y",
  "z",
  "0",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "~",
  "`",
  "!",
  "@",
  "#",
  "$",
  "%",
  "^",
  "&",
  "*",
  "(",
  ")",
  "_",
  "-",
  "+",
  "=",
  "{",
  "[",
  "}",
  "]",
  ",",
  "|",
  ":",
  ";",
  "<",
  ">",
  ".",
  "?",
  "/",
];

let passwordGeneBtn = document.getElementsByClassName("password-gene-btn");
let passwordBtn = document.getElementById("password-btn");
let passwordValue1 = document.querySelector(".password-value1")
let passwordValue2 = document.querySelector(".password-value2")
let passwordLength = 15;


function randomPwd1() {
  let generatedPsw1 = "";
  for (let i = 0; i <= passwordLength - 1; i++) {
    let randomPassIndex = Math.floor(Math.random() * characters.length);
    let randomPass1 = characters[randomPassIndex];
    generatedPsw1 += randomPass1;
  }
  // passwordValue1.textContent = generatedPsw1
  // console.log(generatedPsw1);
  return generatedPsw1
}

function passwordGetter () {
  
  let pass1 = randomPwd1()
  let pass2 = randomPwd1()
  passwordValue1.textContent = pass1
  passwordValue2.textContent = pass2
  // randomPwd1()
  // randomPwd2()
  console.log(pass1)
  console.log(pass2)
  
}

// function randomPwd2() {
//   let generatedPsw2 = "";
//   for (let i = 0; i <= passwordLength; i++) {
//     let randomPassIndex = Math.floor(Math.random() * characters.length);
//     let randomPass2 = characters[randomPassIndex];
//     generatedPsw2 += randomPass2;
//   }
//   passwordValue2.textContent = generatedPsw2
//   console.log(generatedPsw2);
// }
