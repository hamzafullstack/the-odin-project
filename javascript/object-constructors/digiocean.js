// Understanding Prototypes and Inheritance in JavaScript
/* 
introduction :
javascript is a prototype-based language, meaning object properties and methods can be shared through generalized objects that have the ability to be cloned and extended.. 

JavaScript prototypes
every object in javascript has an internal property called [[prototype]]. we can demonstrate this by creating a new empty object...
*/
let x = {}; // empty object
// This is the way we would normally create an object, but there is another way called object constructor:
let y = new Object(); // Object constructors.
/* 
*********
The double square brackets that enclose [[Prototype]] signify that it is an internal property, and cannot be accessed directly in code.
*********

To find the [[Prototype]] of this newly created object, we will use the getPrototypeOf() method.
*/
console.log(Object.getPrototypeOf(x)); // [Object: null prototype] {}

// another way to find the [[prototype]] is through the __proto__ property. it will exposes the internal [[prototype]] of an object.. its important to note that .__proto__ is a legacy feature and should not be used in production code,
x.__proto__; // work same way..
// it is important that every object in javascript has a [[prototype]] as it creates a way for any two or more objects to be linked..

// Prototype inheritance:
/*
when you attempt to access a property or method of an object, javascript will first search on the object itself, and if it isnot found, it will search the object's [[prototype]] . if after consulting both the object and it's [[prototype]] still no match is found, javascript will check the prototype of the linked objects, and conitnue searching untill the end of the prototype chain is reached.

at the end of the prototype chain is Object.prototype. All objects inherit the properties and methods of object. Any attempt to search beyond the end of the chain results in null.

In our example, y is an empty object that inherits from Object. y can use any property or method that Object has, such as toString().
*/
y.toString();
console.log(y.toString()); // [Object Object..].

// lets look at another example like working with arrays..
let z = []; 
// keep in mind that we could also write it as an array constructor, let z = new Array();
const a = new Array(); // same as above.
// if we take a look at the [[prototype]] of the new array,, it has more properties and methods than the x object it has inherited everything from Array.prototype..
a.__proto__;
console.log(a.__proto__); //Object(0) []
// We can chain two prototypes together now, since our prototype chain is longer in this case. It looks like y -> Array -> Object.
a.__proto__.__proto__;
a.__proto__ === Array.prototype;            // true
a.__proto__.__proto__ === Object.prototype; // true
// We can also use the isPrototypeOf() method to accomplish this.
Array.prototype.isPrototypeOf(a);      // true
Object.prototype.isPrototypeOf(Array); // true
// instanceof operator to test whether the prototype property of a constructor appears anywhere within an object’s prototype chain.

a instanceof Array; // true]
/*
To summarize, All JavaScript objects have a hidden internal [[prototype]] property(within maybe exposed through __proto__ in some browsers).
Objects can be extended and will inherit the properties and methods on [[prototype]] of their constructor.

these prototypes can be chained and each additional object will inherit everything throughout the chain...  the chain ends with the Object.prototype.
*/

// constructor functions....
/*
constructor functions are function that are used to construct new objects.. The new operator is used to create new instances based off a constructor function.
we have seen some built-in JavaScript constructors, such as new Array() and new Date(), but we can also create our own custom templates from which to build new objects...

a constructor function is just a regular function. it becomes a constructor when it is called on by an instance with the new keyword.. in JavaScript, we capitalize the first letter of a constructor function by convention.
*/

// Initialize a constructor function for a new Hero
function Hero(name, level) {
    this.name = name;
    this.level = level;
}
/* 
we have created a constructor function called Hero with two parameters: name and level.
this keyword will refer to the new instance that is created so setting this.name to the name param ensures th new object will have a name property...
*/
let hero1 = new Hero('Hamza', 1);
// if we console out hero1 we will see a new object has been created with the new properties set as expected..
console.log(hero1); // Hero { name: 'Hamza', level: 1 }
// now if we get the [[prototype]] of hero1 we will be able to see the constructor as hero(). 
console.log(Object.getPrototypeOf(hero1)); //{}
// note: in chrome developer console output: constructor: ƒ Hero(name, level)
// it is a common practice in javascript to define methods on the prototype for increased efficiency and code readibility. we can add a method to hero using prototype. we will create a greet() method..

// add great method to the hero prototype.
Hero.prototype.greet = function() {
    return `Hello ${this.name}!`;
}
/* 
since greet() is in the prototype of Hero, and hero1 is an instance of Hero, the method is available to hero1...


its like: baap ki jaidaad pe aulaad ka haq.. (hehehaha)
*/
console.log(hero1.greet()); // Hello Hamza!
/* 
if you inspect the [[prototype]] of Hero, you will see greet() as an available option now...

this is good, but now we want to create charector classes for the heroes to use. it wouldn't make sense to put all the abilities for every class into the Hero constructor, because different classes will have different abilities. we want to create new constructor functions, but we also want them to be connected to the original Hero...

we can use call() method to copy over properties from one constructor into another constructor.
*/

// initialize warrior constructor
function Warrior(name, level, weapon) {
    // chain constructor with call.
    Hero.call(this, name, level);
    //add a new property
    this.weapon = weapon;
}
// initialize healer constructor
function Healer(name, level, spell) {
    Hero.call(this, name, level);
    this.spell = spell;
}
/* 
both new constructors now have the properties of Hero and a few unique ones. we'll add the attack() method to warrior and the heal method to healer..
*/
Warrior.prototype.attack = function() {
    return `${this.name} attacks with the ${this.weapon}.`;
}
Healer.prototype.heal = function() {
    return `${this.name} casts ${this.spell}.`;
}
// at this point we will create our charecters with two new charecter classes available.
const hero2 = new Warrior('Hamza', 1, 'AK47');
const hero3 = new Healer('Ayesha', 1, 'Cure');
// hero2 is now recognized as a warrior with the new property.
console.log(hero2); // Warrior { name: 'Hamza', level: 1, weapon: 'AK47' 
// we can use the new methods we set on the Warrior prototype.
console.log(hero2.attack()); // Hamza attacks with the AK47.
/* 
Prototype properties and methods are not automatically linked when you use call() to chain constructors. We will use Object.setPropertyOf() to link the properties in the Hero constructor to the Warrior and Healer constructors, making sure to put it before any additional methods.
*/

// Link prototypes and add prototype methods
Object.setPrototypeOf(Warrior.prototype, Hero.prototype);
Object.setPrototypeOf(Healer.prototype, Hero.prototype);
// All other prototypes methods added below..

// Now we can successfully use prototype methods from Hero on an instance of a Warrior or Healer.
hero2.greet();

// conclusion:
/* 
JavaScript is a prototype based language, and functions differently than the traditional class-based paradigm that many other Object-oriented languages use...


https://www.digitalocean.com/community/tutorials/understanding-prototypes-and-inheritance-in-javascript
*/