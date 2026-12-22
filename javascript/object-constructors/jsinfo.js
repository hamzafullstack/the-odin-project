// https://javascript.info/prototype-inheritance
/*
Prototypal inheritance
In programming, we often want to take something and extend it.
we do like to reuse what we have in user, not copy/reimplement its methods, just build a new object on top of it..
prototypal inheritance is a language feature that helps in that.
*/

/* [[prototype]]
In JavaScript, object have a special hidden property [[prototype]] (as named in the specification), that is either null or reference another object. that object is called "a prototype":

When we read a property from object, and it’s missing, JavaScript automatically takes it from the prototype. In programming, this is called “prototypal inheritance”. 

The property [[Prototype]] is internal and hidden, but there are many ways to set it.
*/
