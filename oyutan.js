class Oyutan {
  constructor(name, age){


    this.name = name ? name : 0;
    this.age = age ? age : 0;

  }
  introduce(){
    return " hi i'm " + this.name + " i'm " + this.age + " years old"
  }
};
const oyutanOne = new Oyutan("Sarah", 20);
console.log(oyutanOne.introduce());