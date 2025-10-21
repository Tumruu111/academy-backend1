 export const word = () => {

 var word = ['Rock','Paper','Scissors','Things'];
const getRandomWord = () => {
 return Math.floor(Math.random()*word.length);
}; 
const userWord = window.prompt('Ug taana uu?');
if(getRandomWord === userWord){
     console.log('Zuv taalaa')
 }else if(getRandomWord !== userWord){
     console.log('buruu taalaa')
 };
};

 






