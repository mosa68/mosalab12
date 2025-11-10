console.clear();

// Task 2
console.log("Welcome to JavaScript Console Lab!");

let score = 100;
const PI = 3.14159;
var username = "DevExplorer";
console.log(Score: ${score}, PI: ${PI}, User: ${username});

const circleArea = (radius) => Math.PI * radius ** 2;
console.log("Area of circle (r=5):", circleArea(5));

// Task 3
let userAge = prompt("How old are you?");
if (userAge >= 18) console.log("✅ Access granted!");
else console.log("❌ Sorry, adults only.");

let dayNum = parseInt(prompt("Enter a number (1-7):"));
switch (dayNum) {
  case 1: console.log("Sunday"); break;
  case 2: console.log("Monday"); break;
  default: console.log("Invalid input!");
}

for (let i = 2; i <= 10; i += 2) {
  console.log(Even number: ${i});
}

// Task 4
let fruits = ["Apple", "Banana", "Orange"];
fruits.push("Grapes");
console.log("Second fruit:", fruits[1]);

let userSettings = new Map();
userSettings.set("theme", "dark");
console.log("Current theme:", userSettings.get("theme"));
