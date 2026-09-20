let a = 10;
let b = 20;

// Arithmetic 
console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
console.log(a % b);

// Comparison 
console.log (a>b);
console.log (a === b);

// Logical 
console.log (a > 5 && b < 5);
console.log(a < 5 || b < 5);

// Ternary 
const result = a > b ? "A is greater thab B " : "B is greater than A"; 
console.log (result);

// Nullish Coalescing
const username = null;
console.log (username ?? "Guest"); // This will print "Guest" because the username is null and we are using the nullish coalescing operator to provide a default value.

// Optional Chaining
// const username = {};
// console.log (username?.name); // This will print undefined because the username object does not have a name property and we are using the optional chaining operator to avoid an error.

// Bitwise
const x = 5;    
const y = 3;
console.log(x & y); // This will print 1 because it performs a bitwise AND operation on the binary representations of x and y.

// Assignment
let c = 10;
c += 5;
console.log(c); // This will print 15 because it adds 5 to the initial value of c.

// String
const str1 = "Hello";
const str2 = "World";
console.log(str1 + " " + str2); // This will print "Hello World" because it concatenates the two strings with a space in between.

// Typeof
console.log(typeof str1); // This will print "string" because str1 is a string.

// Instanceof
console.log(str1 instanceof String); // This will print false because str1 is a primitive string, not an instance of the String object.

// Delete
const obj = {name: "Rohit", age: 20};
delete obj.age;
console.log (obj); // This will print {name: "Rohit"} because we have deleted the age property from the obj object.

// Spread
const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5];
console.log(arr2); // This will print [1, 2, 3, 4, 5] because we have used the spread operator to create a new array arr2 that includes all elements of arr1 followed by 4 and 5.

// Rest
function sum(...numbers) {
    return numbers.reduce((acc, curr) => acc + curr, 0);
}
console.log(sum(1, 2, 3, 4, 5)); // This will print 15 because it sums all the numbers passed to the function.