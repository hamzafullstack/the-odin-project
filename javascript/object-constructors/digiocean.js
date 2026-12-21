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
