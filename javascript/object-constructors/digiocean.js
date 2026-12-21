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