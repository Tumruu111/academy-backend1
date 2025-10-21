export const shoo = () => {
const shoo1 = Math.floor (Math.random*6)+1;
const shoo2 = Math.floor (Math.random*6)+1;
const userResult = shoo1 + shoo2;
if(userResult === 7 || userResult === 11){
    console.log('ta yallaa');
}else if(userResult !== 7 || userResult !== 11){
    console.log('ta yalagdlaa'); 
};
const printResult = (userResult) => {
    return `result: ${userResult}`;
};
};
