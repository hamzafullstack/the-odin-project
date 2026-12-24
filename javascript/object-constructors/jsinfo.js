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
const animal = {
    eat: true
};
const rabbit = {
    jump: true
};
rabbit.__proto__ = animal; // sets rabbit.[[Prototype]] = animal.
console.log(rabbit.eat); // true.
console.log(rabbit.jump); // true.
// The line (.__proto__) sets animal to be the prototype of rabbit.
/* Javascript follows the [[prototype]] reference and find it in animal - (look from the bottom up.) 

we can say that "animal" is the prototype of rabbit, or "rabbit" prototypically inherits from "animal".
*/

// another prototype example
const animals = {
    eats: true,
    walk() {
        console.log('Animals walk');
    }
};
let kangroo = {
    jumps: true,
    __proto__: animals
};

// walk is taken from the prototype
kangroo.walk(); // Animals walk.

// The prototype chain can be longer.
const bird = {
    eats: true,
    fly() {
        console.log('bird fly');
    }
};

const eagle = {
    jumps: true,
    __proto__: bird
};

const longWings = {
    wingsLength: 10,
    __proto__: eagle
};

// fly is taken from the prototype chain
longWings.fly(); // bird fly.
console.log(longWings.jumps); // true (from eagle).
// there are only two limitations: the reference can't go in circle. the value of __proto__ can be either an object or null. other types are ignored..

/*__proto__ is a historical getter/setter for [[prototype]]
the __proto__ property is a bit outdated. it exists for historical reasons, modern javascript suggests that we should use Object.getPrototypeOf() / Object.setPrototypeOf()

*/

// Writing doesn't use prototype.
// The prototype is only used for reading properties.
const human = {
    eats: true,
    run() {
        // This method won't works be used by ali.
        console.log('Ali runs like your a turtle');
    }
};
const ali = {
    __proto__: human
};
ali.run = function() {
    console.log('Ali! runs like an athlete');
};
ali.run(); // Ali! runs like an athlete
// from now on ali.run() call finds the method immediately in the object and executes it without using the prototype.. accessor properties are an exception.

// another prototype example.
let user = {
    name: 'Kashif',
    surname: 'Baloch',
    
    set fullName(value) {
        [this.name, this.surname] = value.split(' ');
    },
    get fullName() {
        return `${this.name} ${this.surname}`;
    }
};

let admin = {
    __proto__: user,
    isAdmin: true
};
console.log(admin.fullName); // Kashif Baloch
// setter triggers!
admin.fullName = 'Zahid Baloch'; 
console.log(admin.fullName); // Zahid Baloch, state of admin modified.
console.log(user.fullName); // Kashif Baloch, State of user protected...

// the value of 'this' keyword
/* 
the this isnot affected by prototypes at all.
no matter where the method is found: in an object, prototype or method call, this is always the object before the dot..
So, the setter call admin.fullName= uses admin as this, not user.
 when the inheriting objects run the inherited methods, they will modify only their own states, not the state of the big object.
*/

const shop = {
    open() {
        if(!this.is9Pm) {
            console.log(`It's Open`);
        }
    },
    closed() {
        this.is9Pm = true;
    }
};
const shopKeeper = {
    name: "Muhammed Murad",
    __proto__: shop
};

// modifies shopKeeper.is9Pm
shopKeeper.closed();

console.log(shopKeeper.is9Pm); // true
console.log(shop.is9Pm); // undefined.
// As a result, methods are shared, but the object state is not.

// for ...in loop
/* 
The for in loop iterates over inherited properties too...
*/

const nawaz = {
    ride: true
};
const murad = {
    drive: true,
    __proto__: nawaz
};

// Object.Keys only returns own keys...
console.log(Object.keys(murad)); // drive.

// for...in loops over both own and inherited keys.
for(let prop in murad) console.log(prop); // drive, then ride.
/* 
in case we do like to exclude inherited properties, there's a built-in method Object.prototype.hasOwnProperty()
https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/hasOwnProperty
*/


// Object.hasOwnProperty(Key)
const person = {
    eats: true
};
const Muzammil = {
    jumps: true,
    __proto__: person
};
for(let Prop in Muzammil) {
    let isOwn = Muzammil.hasOwnProperty(Prop);
    if(isOwn) {
        console.log(`Our: ${Prop}`); // Our: jumps.
    }else {
        console.log(`Inherited: ${Prop}`); // inherited: eats.
    }
}
/* 
Object.hasOwnProperty(Key) is a built in method,
its not enumerable, just like all other properties of object.prototype. it has enumerable: false flag..
for ...in only lists enumerable properties.
*/

/* Almost all other key/value-getting methods ignore inherited properties.
almost all other key/value-getting methods such as object.keys, object.values, and so on ignore inherited properties.

the only operate on the object itself. properties from the prototype are not taken into account.
*/

// Summary:
/* 
In JavaScript, all objects have a hidden [[prototype]] property that's either another object or null.
we can use obj.__proto__ to access it (but not recommanded).
The object referenced by [[prototype]] is called a prototype.

*/