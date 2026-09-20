// 1. String 
const myName = "Rohit";
console.log (typeof myName);

// 2. Number
const myAge = 20;
console.log (typeof myAge);

// 3. Boolean
const isAdult = true;
console.log (typeof isAdult);

// 4. Null
let selectedColor = null;
console.log (selectedColor); // This will print null because we have assigned null to the variable selectedColor.

// 5. Undefined
let name;
console.log (name); // This will print undefined because we have not assigned any value to the variable name.

//6. Nan
const result = "hello" /2;
console.log (result); // This will print NaN because we are trying to divide a string by a number which is not possible.

//7. Symbol
const id1 = Symbol ("id");
const id2 = Symbol ("id");
console.log (id1===id2); // This will print false because the symbol are unique and even if we create two symbol with the same description they will be different.

//8. BigInt
const bigNumber = 1234567890123456789012345678901234567890n;
console.log (typeof bigNumber); // This will print bigint because we have assigned a big integer value to the variable bigNumber.

// 9. Object
const person = {
    name : " Rohit",
    age: 20
}
console.log (person.age); // This will print 20 because we have assigned the value 20 to the property age of the object person.
console.log (person); // This will print the object person with its properties name and age.

// 10. Array
const fruits = ["Apple", " Banana", 'Mango'];
console.log (fruits[1]); // This will print Banana because we have assigned the value Banana to the index 1 of the array fruits.

console.log (Array.isArray (fruits)); // This will print true because we have used the Array.isArray() method to check if the variable fruits is an array or not.

// 11. Function
function greet (name) {
    console.log (`Hello ${name}`);
}
greet ("Rohit"); // This will print Hello Rohit because we have called the function greet with the argument "Rohit".

// 12. Date 
const date = new Date();
console.log (date); // This will print the current date and time because we have created a new Date object and assigned it to the variable date.    

// 13. RegExp
const pattern = /ab+c/;
console.log (pattern); // This will print /ab+c/ because we have created a new RegExp object and assigned it to the variable pattern.
    