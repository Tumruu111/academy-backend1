class Rectangle {
    constructor(height,width){
        this.height;
        this.width;
    }

    area(){
        return this.height * this.width;
    }
    perimetr(){
        return 2 * (this.height + this.width);
    }
};
const rectangleOne = new Rectangle(10, 2);
console.log(rectangleOne.area(), rectangleOne.perimetr());