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