// Task 1: Add Type Annotations
// Add proper TypeScript types to the following variables:
// let username = "John";
// let age = 25;
// let isAdmin = false;
// let salary = 5000;

let username: string = "John";
let age: number = 25;
let isAdmin: boolean = false;
let salary: number = 5000;

// Task 2: Identify Inferred Types
// What types does TypeScript infer here?
// let city = "London";
// let year = 2024;
// let isOnline = true;
// Ask students:
//  Do we need explicit types here? Why or why not?

let city = "London"; // TypeScript infers this as a string
let year = 2024; // TypeScript infers this as a number
let isOnline = true; // TypeScript infers this as a boolean
// We do not need explicit types here because TypeScript can infer the types based on the assigned values.

// Task 3: Fix Type Errors
// Why does this code cause an error?
// let score = 10;
// score = "high";
// Ask them to:
//  Explain the error
//  Fix it properly

// The error occurs because we initially declared 'score' as a number (10),
//  and then we are trying to assign a string ("high") to it, which is not allowed in TypeScript.
let score: number | string = 10; 
score = "high"; // Now this is allowed!


// Task 4: Create a Union Type Variable
// Create a variable userId that can be:
//  a number
//  OR a string
// Then assign:
// userId = 101;
// userId = "A101";

let userId: number | string;
userId = 101; // valid assignment
userId = "A101"; // valid assignment

// Task 5: Define Object Type
// Create an object user with:
//  name (string)
//  age (number)
//  isActive (boolean)
// Add proper type annotation.
type User = {
  name: string;
  age: number;
  isActive: boolean;
};
const user: User = {
  name: "Alice",
  age: 30,
  isActive: true,
};

// Task 6: Create a Reusable Object Type
// Create a type called Product with:
//  id (number)
//  name (string)
//  price (number)
// Then create 2 product objects using that type.
type Product = {
  id: number;
  name: string;
  price: number;
};
const product1: Product = { id: 1, name: "Laptop", price: 999.99 };
const product2: Product = { id: 2, name: "Smartphone", price: 499.99 };

// Task 7: Optional Property
// Update Product type to include:
//  description (optional string)
// Create one product with description and one without.

type ProductWithDescription = {
  id: number;
  name: string;
  price: number;
  description?: string; // optional property
};
const productWithDesc: ProductWithDescription = {
  id: 3,
  name: "Tablet",
  price: 299.99,
  description: "A powerful tablet.",
};
const productWithoutDesc: ProductWithDescription = {
  id: 4,
  name: "Headphones",
  price: 199.99,
};

// Task 8: Typed Arrays
// Declare:
//  An array of numbers
//  An array of strings
//  An array of booleans
let numbers: number[] = [1, 2, 3, 4, 5];
let strings: string[] = ["apple", "banana", "cherry"];
let booleans: boolean[] = [true, false, true];

export {};

