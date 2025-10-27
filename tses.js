import { rockpaper } from "./rockpaper.js";
import { word } from "./word.js";
import { dice } from "./dice.js";
import { number } from "./number.js"
const rockpaperBtn = document.getElementById("rockpaper");
    rockpaperBtn.addEventListener("click",rockpaper());

const games = {
    rock: () =>{
       rockpaper()
    },
  word: () => {
    console.log("Word togloh gj bn");
     word()
  },
  dice: () => {
    console.log("Dice togloh gj bn");
     dice()
  },
  number: () => {
    console.log("Number togloh gj bn");
     number()
  }

};



