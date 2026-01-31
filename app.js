const person = {
name:'Muhammad',
introduce() {
console.log(`My name is ${this.name}`);
  }
};

console.log(person);
console.log(person.toString());
// console.log(person.test());
console.log(person.introduce());
// Constructor Functions
const Car =function (brand, color, weith) {
this.brand = brand;
this.color = color;
this.weith=weith;
};

// ES6 Classes
class Car {
constructor(brand, color) {
this.brand = brand;
this.color = color;
  }
}
Object.create()

const CarProto = {
init(brand, color) {
this.brand = brand;
this.color = color;
  }
};

const bmw =Object.create(CarProto);
bmw.init('bmw','black');
function Car(brand, color, price) {
this.brand = brand;
this.color = color;
this.price=price;
this.drive =function () {
console.log(this.brand +' yurmoqda');
  };
}
Car.prototype.drive =function () {
console.log(this.brand +' yurmoqda '+ this.price +'$ '+ this.color);
};
function Car(bmw, black) {
bmw.brand = bmw;
bmw.color = black;
}

const bmw =new Car('bmw','black',25000);
const mers=new Car("mers", "white", 50000);
const chevrolet=Car("chevrolet", "red", 10000)
console.log(bmw);
console.log(mers);
console.log(mers)
console.log(mers.drive())
console.log(bmw.drive());

function Person(){

}
console.log(bmw instanceof Car);
console.log(mers instanceof Person);
const car1={brand:"Volva", model:"CX90", year:2020};
const car2={brand:"Mers", model:"S class", year:2025};
const car3={brand:"bmw", model:"M5", year:2024};
const car4={brand:"Audi", model:"A6", year:2016};
const Audi=new Car("Audi","A6", "2016");




