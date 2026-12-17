// Organizing code with objects
// objects are using to store and retrieve data..

// refresher 
// there are multiple ways to define objects in javascript, but in many cases object literal syntax is used as follows.
const myObject  = {
    property: 'value!',
    otherProperty: 77,
    'obinoxious property': function() {
        // do something useful...
    },
}
// there are also 2 ways to get information out of an object: dot notation and bracket notation..
// dot notation 
console.log(myObject.property); // value!
// bracket notation
console.log(myObject['obinoxious property']); // function.
/*
which method you use will depend on context. dot notation is cleaner and is usually preferred but there are plenty of circumstances when it is not possible to use it.. 
*/

// Objects as a data structure...
/*
You have already been introduced to the basic use of a javascript object - storing related information with key/value pairs. this is one of the simplest ways you can begin to organize your code!
*/

// without objects..
const playerOneName = 'Hamza';
const playerTwoName = 'Kashif';
const playerOneMarker = 'X';
const playerTwoMarker = 'O';
// now using objects 
const playerOne = {
    name: 'Ameer Hamza',
    marker: 'X',
};
const playerTwo = {
    name: 'Kashif',
    marker: 'O',
};
// at first glance the first doesn't seem so bad.. but the benefits of the second approach are huge! since the values assigned to keys in objects instead of a bunch of long isolated variable names we can use briefer variable names that arguably easier to read at a glance, where the object name helps give context normally, name and marker would not be resuable in the same scope, but via namespacing we can still them as part of playerone.name playertwo.marker etc.
// but naming isn't the only benefit. Grouping related data togather also into objects allows you to pass all the data around more easily..
// Example :
function gameOver(winningPlayer) {
    console.log('congratulations!');
    console.log(`${winningPlayer.name} (${winningPlayer.marker}) is the winner`)
}
// objects are useful and very like swiss army tool..

// Objects as a design pattern
/*
The Grouping power of objects isnot just useful for organizing data, its useful for organizing functionality as well. using objects for this purpose is one of the core tenets of object oriented programming (OOP).
we are not limited to storing data in objects, we can store logic aswell via methods. which are just functions that are part of an object, then use those methods to interact with the data...

--> nearly anything you can think about can be described as an object. to do so, all you have to ask yourself what properties (physical or conceptual) does my things have? and how can i interact with it.. the properties or attributes of a thing are expressed as properties. 
*/

// Example :
const car = {
    make: 'Toyota',
    model: 'Camry - Hybird',
    year: '2024',
    color: 'silver',
    priceAED: 120000,
};
// You may wnat to have ability to apply a discount to car, or get a summary of all of the details in one go.. this keyword is useful in objects this keyword is used to refer to the object a particular method is called from,

const myCar = {
    make: 'Suzuki',
    model: 'Alto',
    year: 2025,
    color: 'White',
    pricePKR: 3500000,

    // a method is just a function assigned to a property
    applyDiscount: function(discountPercentage) {
        const multiplier = 1 - discountPercentage / 100;
        this.pricePKR *= multiplier;
    },
    // shorthand way to add a method to an object literal
    getSummmary() {
        return `${this.year} ${this.make} ${this.model} in ${this.color}, price at ${this.pricePKR} (PKR).`
    },
    // ...anyother methods.
};
console.log(myCar.getSummmary());

// Arrow function and this keyword..
// The this keyword behaves differently inside arrow functions compared to traditional function expressions,(which includes the shorthand syntax).
// this keyword can be used to read and assign properties of an object in exactly the same way you would for any other variable that points o an object.
