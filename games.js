
import { rockpaper } from "./rockpaper.js";
import { word } from "./word.js";
import { shoo } from "./shoo.js";
import { number } from "./number.js"
const games = {
    rock:() =>{
       rockpaper()
    },
  word: () => {
    console.log("Word togloh gj bn");
     word()
  },
  shoo: () => {
    console.log("Shoo togloh gj bn");
     shoo()
  },
  number: () => {
    console.log("Number togloh gj bn");
     number()
  }
};

const game = window.prompt("Ymar togloom togloh we");

games[game]();


const startGame = () => {
  const userValueString = window.prompt("1 haich, 2 chuluu, 3 daawuu");

  const userValueInt = Number(userValueString);

  const computerValue = getRandomNumber();

  if (userValueInt === computerValue) {
    window.alert("Tentslee!", printResult(userValueInt, computerValue));

    endGameAnswer();
  } else if (userValueInt === 1 && computerValue === 3) {
    window.alert("User yallaa!" + printResult(userValueInt, computerValue));
    endGameAnswer();
  } else if (userValueInt === 2 && computerValue === 1) {
    window.alert("User yallaa!" + printResult(userValueInt, computerValue));
    endGameAnswer();
  } else if (userValueInt === 3 && computerValue === 2) {
    window.alert("User yallaa!" + printResult(userValueInt, computerValue));
    endGameAnswer();
  } else {
    window.alert("Computer yallaa!" + printResult(userValueInt, computerValue));
    endGameAnswer();
  }
};

startGame();




