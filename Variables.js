// Let - Block Scoped - Use when the value can change

let age = 20;
age = 21;
console.log (age);

// const - Block Scoped - Use when the value cannot change
const birthYear = 2006;
// birthYear = 2027; // This would cause an error
console.log (birthYear);


const user = {
    userName: "Rohit"
};
user.Name = "Rohit Pawar"; // this is allowed because we are not changing the reference of the object just adding the new property to the object. 

console.log (user.Name);

var x = 100 ;
if (true) {
    var x = 20 ; 
}
console.log (x);  // this will print 20 because var is function scoped and not block scoped.

// Practical no 1 

const name = "Rohit";
let myAge = 20;
const city = "Nashik";
console.log (`My name is ${name} and I am ${myAge} years old. I live in ${city}`);
age = age+1;
console.log (`Next year I will be ${age} years old.`);

// const myName = "Rohit";
// myName = "Rahul"; //  THis will cause an error becaus we can not change the valuse of const variable.

