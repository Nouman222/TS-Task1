// Task 1: Add Type Annotations
// Add proper TypeScript types to the following variables:
// let username = "John";
// let age = 25;
// let isAdmin = false;
// let salary = 5000;
var username = "John";
var age = 25;
var isAdmin = false;
var salary = 5000;
// Task 4: Identify Inferred Types
// What types does TypeScript infer here?
// let city = "London";
// let year = 2024;
// let isOnline = true;
// Ask students:
//  Do we need explicit types here? Why or why not?
var city = "London"; // TypeScript infers this as a string
var year = 2024; // TypeScript infers this as a number
var isOnline = true; // TypeScript infers this as a boolean
// We do not need explicit types here because TypeScript can infer the types based on the assigned values.
// Task 5: Fix Type Errors
// Why does this code cause an error?
// let score = 10;
// score = "high";
// Ask them to:
//  Explain the error
//  Fix it properly
// The error occurs because we initially declared 'score' as a number (10),
//  and then we are trying to assign a string ("high") to it, which is not allowed in TypeScript.
var score = 10;
// Task 6: Create a Union Type Variable
// Create a variable userId that can be:
//  a number
//  OR a string
// Then assign:
// userId = 101;
// userId = "A101";
var userId;
userId = 101; // valid assignment
userId = "A101"; // valid assignment
var user = {
    name: "Alice",
    age: 30,
    isActive: true,
};
var product1 = { id: 1, name: "Laptop", price: 999.99 };
var product2 = { id: 2, name: "Smartphone", price: 499.99 };
var productWithDesc = {
    id: 3,
    name: "Tablet",
    price: 299.99,
    description: "A powerful tablet.",
};
var productWithoutDesc = {
    id: 4,
    name: "Headphones",
    price: 199.99,
};
// Task 11: Typed Arrays
// Declare:
//  An array of numbers
//  An array of strings
//  An array of booleans
var numbers = [1, 2, 3, 4, 5];
var strings = ["apple", "banana", "cherry"];
var booleans = [true, false, true];
// Task 16: Type Narrowing 
// Create a function that: 
//  Accepts value: string | number 
//  If string → return string length 
//  If number → return number squared
function processValue(value) {
    if (typeof value === "string") {
        return value.length;
    }
    else {
        return value * value;
    }
}
console.log(processValue("Hello"));
console.log(processValue(10));
