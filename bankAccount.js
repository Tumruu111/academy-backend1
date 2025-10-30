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
        if(this.balance - ownerValue < 0 ){
            return 'Uldegdel hureltsehgui bn';
        }
    }
};
const ownerOne = new BankAccount ("Bat", 300000);

 