// introduction 
/*
now we know how to organize data functionality using objects,, 
its important to learn some strategies for creating duplicates (often called instances) of objects, and using existing types of objects as a base for creating new ones through inheritance..
*/

// Object constructors.
// manually typing out the content of all of our objects with object literals is not always feasible... when you have a specific type of object that you need to make multiple of, a better way to create them is using an object constructor, which is really just a function..
function Player(name, marker) {
    this.name = name;
    this.marker = marker;
}
// the only difference is that you use it by calling the function with the keyword new:
const player = new Player('Hamza', 'X');
console.log(player.name);
/*
when we call a function with "new" keyword its creates a new object, makes "this" inside the function refer to that object, and makes that object inherit from the function's .prototype property. even without the return..
just like with objects created using the object literal method, you can add functions to the object...
*/
function players(name, marker) {
    this.name = name;
    this.marker = marker;
    this.sayName = function() {
        console.log(this.name);
    };
}
const player1 = new players('Zahid', 'O');
const player2 = new players('Kashif', 'X');
player1.sayName(); //zahid
player2.sayName(); //Kashif

// Safeguarding constructors.
/* 
since constructors can be called without using new by mistake, which would cause "hard to track" errors as it won't do all the new object and this binding stuff we should safeguard them...

you can use the new.target meta-property like this which will through an error if player is called without new::::
*/
function Playertest(name, marker) {
  if (!new.target) {
    throw Error("You must use the 'new' operator to call the constructor");
  }
  this.name = name;
  this.marker = marker;
  this.sayName = function() {
    console.log(this.name);
  };
}
// console.log vs return.
/*
console.log for example and demonstration, generally more sensible to make them return values..
*/

// The Prototype.
/*
In JavaScript, all objects can be linked to another object. which is called their prototype(also known as its [[prototype]]). if a property or method is not found on the object itself, javascrtipt looks for it in the [[prototype]].
1 all objects in javascript have a [[prototype]].
2 the [[prototype]] is another object.
3 that the original object inherits from, and has access to all of its [[prototpe]]'s mehtod and properties..
*/

// Accessing an object's [[prototype]].
/*
conceptually, you now might feel like you know, or at least have an idea of what a [[prototype]] of an object is..

check
*/
Object.getPrototypeOf(player1) === Player.prototype; // returns true
Object.getPrototypeOf(player2) === Player.prototype; // returns true
/*
1: All objects in JavaScript have a [[Prototype]].
https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/getPrototypeOf

2: The [[Prototype]] is another object…

3: …that the original object inherits from, and has access to all of its [[Prototype]]’s methods and properties:
*/

// .__proto__ 
/*
in some docs or codebases, you may see .__proto__ being used on an object toget or set it's [[prototype]] instead of using object.getPrototypeOf() or Object.setPrototypeOf() this is due to historical reasons .__proto__ is a non-standard and deprecated approach so its not recommended to use it access an object's [[prototype]].
https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/proto
*/

// Object.getPrototypeOf() vs prototype.
/*
.prototype is a property of functions that determines what a new object instance's [[prototype]] will be set to when the function is called with new. .prototype is not for accessing an object's [[prototype]] - that's what Object.getPrototypeOf() is for..
*/

// Prototypal inheritance.
/*
1: we can define properties and functons common among all objects on a prototype to save memory.. 
2:allow multiple object to share and reuse behavior through javascript's prototypal inheritance mechanism, such as allowing player1 and player2 to access function like .sayhello define on player.prototype.
*/
Object.getPrototypeOf(Player.prototype) === Object.prototype;
player1.valueOf();

// what is this .valueOf function, and where did it come from if we did not define it? 
// it comes as a result of Object.getPrototypeOf(Player.prototype) having the value of object.prototype! this means that player.prototype is inheriting from object.prototype.

player1.hasOwnProperty("valueOf"); // false
Object.prototype.hasOwnProperty("valueOf"); // true
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/hasOwnProperty
/* The hasOwnProperty() method of Object instances returns a boolean indicating whether this object has the specified property as its own property (as opposed to inheriting it). -MDN-Docs. */
Object.prototype.hasOwnProperty("hasOwnProperty"); // true
/* 
Note:

Every prototype object inherits from Object.prototype by default, whether directly or indirectly.
An object’s Object.getPrototypeOf() value can only be one value (an object cannot have multiple [[Prototype]]s).
*/


// Recommanded method of prototypal inheritanc
/*
we use Object.getPropertyOf() to get view the [[prototype]] of an Object.
we can ue Object.setPrototypeOf() to set or mutate it.
*/
function Person(name) {
  this.name;
}
Person.prototype.sayName = function() {
  console.log(`Hello, I'm ${this.name}!`);
}
function BestPlayer(name, marker) {
  this.name = name;
  this.marker = marker;
}
BestPlayer.prototype.getMarker = function() {
  console.log(`My marker is ${this.marker}`);
};
Object.getPrototypeOf(BestPlayer.prototype); // returns Object.prototype
// Now make `Player` objects inherit from `Person`
Object.setPrototypeOf(BestPlayer.prototype, Person.prototype);
Object.getPrototypeOf(BestPlayer.prototype); // returns Person.prototype

const bestplayer1 = new BestPlayer('Shoaib', 'X'); // Hello I'm Shoaib!
const bestplayer2 = new BestPlayer('Sobdar', 'O');

bestplayer1.sayName(); // Hello I am Shoaib!
bestplayer2.sayName(); // Hello I'm Sobdar!

bestplayer1.getMarker(); // My Marker is X
bestplayer2.getMarker(); // My marker is O

/* 
Assignments
https://www.digitalocean.com/community/tutorials/understanding-prototypes-and-inheritance-in-javascript
https://javascript.info/prototype-inheritance
https://www.javascripttutorial.net/javascript-this/
*/