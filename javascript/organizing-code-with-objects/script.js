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