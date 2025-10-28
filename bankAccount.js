const ownerValue = prompt('Mungun dungee oruulna uu?')
class BankAccount {
    constructor(owner, balance){
        this.owner = owner ? owner : 0;
        this.balance = balance ? balance : 0;
    }
    deposit(){
        return (this.balance+ownerValue);
    }
    withdraw(){
        return (this.balance-ownerValue);
    }
    
};
const ownerOne = new BankAccount ("Bat", 300000);
console.log(ownerOne.deposit());