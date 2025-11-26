// 1. Declare and initialize an empty multidimensional array
let multiArray = [[], [], []];
console.log("Q1:", multiArray);

// 2. Declare and initialize a multidimensional array representing a matrix
let matrix = [
    [0, 1, 2, 3],
    [1, 0, 1, 2],
    [2, 1, 0, 1],
];
console.log("Q2:");
console.log(matrix[0]);
console.log(matrix[1]);
console.log(matrix[2]);

// 3. Print numeric counting from 1 to 10
console.log("Q3: Counting 1 to 10");
for (let i = 1; i <= 10; i++) {
    console.log(i);
}

// 4. Print multiplication table of a number
let tableNumber = +prompt("Enter table number:");
let tableLength = +prompt("Enter table length:");

console.log(`Q4: Multiplication table of ${tableNumber}`);
for (let i = 1; i <= tableLength; i++) {
    console.log(`${tableNumber} x ${i} = ${tableNumber * i}`);
}

// 5. Print items of an array
let fruits = ["apple", "banana", "mango", "orange", "strawberry"];
console.log("Q5: Fruits Array");
for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}

// 6. Generate series
console.log("Q6: Series Outputs");

// a. Counting
let counting = "";
for (let i = 1; i <= 15; i++) counting += i + ", ";
console.log("Counting:", counting);

// b. Reverse counting
let reverse = "";
for (let i = 10; i >= 1; i--) reverse += i + ", ";
console.log("Reverse Counting:", reverse);

// c. Even
let even = "";
for (let i = 0; i <= 20; i += 2) even += i + ", ";
console.log("Even:", even);

// d. Odd
let odd = "";
for (let i = 1; i <= 19; i += 2) odd += i + ", ";
console.log("Odd:", odd);

// e. Series (2k, 4k...)
let series = "";
for (let i = 2; i <= 20; i += 2) series += i + "k, ";
console.log("Series:", series);

// 7. Search item in array
let snacks = ["cake", "apple pie", "cookie", "chips", "patties"];
let userInput = prompt("Welcome to ABC Bakery. What do you want to order?").toLowerCase();

let found = false;

for (let i = 0; i < snacks.length; i++) {
    if (snacks[i] === userInput) {
        console.log(`${userInput} is available at index ${i}.`);
        found = true;
        break;
    }
}

if (!found) {
    console.log(`We are sorry. ${userInput} is not available in our bakery.`);
}

// 8. Largest number in array
let A = [24, 53, 78, 91, 12];
let largest = A[0];

for (let i = 1; i < A.length; i++) {
    if (A[i] > largest) largest = A[i];
}

console.log("Q8: Largest number is", largest);

// 9. Smallest number in array
let smallest = A[0];

for (let i = 1; i < A.length; i++) {
    if (A[i] < smallest) smallest = A[i];
}

console.log("Q9: Smallest number is", smallest);

// 10. Print multiples of 5 (1 to 100)
console.log("Q10: Multiples of 5 (1–100)");

for (let i = 5; i <= 100; i += 5) {
    console.log(i);
}
