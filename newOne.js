
const name = "John Doe";
console.log(`Hello, ${name}! Welcome to the application.`);

// Function
function addTwoNumbers(a, b) {
    // The scope of the function is called function scope
    let sum = a + b;
    console.log(sum);
}

// Calling the function
addTwoNumbers(10, 50);

// Arrow function
const greetings = (name) => {
    console.log(`Good Morning ${name}`);
};

greetings("Joe");

// Function that divides two numbers
function divideTwoNumbers(num1, num2) {
    let result = num1 / num2;
    console.log(`The Results Of ${num1} and ${num2} is: ${result}`);
}

divideTwoNumbers(30, 3);

// Arrow function that divides three numbers
const divThree = (x, y, z) => {
    let divOf3 = x / y / z;
    console.log(`The division of three numbers is ${divOf3}`);
};

divThree(100, 2, 2);

// Variables
const stallName = "Mama Akos Kitchen";
const price = 35;
let qty = 2;

qty = 3;

console.log(`The total price of ${stallName} is ${price * qty}`);

console.log(typeof price);

const subTotal = price * qty;
const message = `The total price of ${stallName} is ${subTotal}`;

console.log(message);

// Comparison and logical operators
console.log(subTotal > 50 && qty < 5);
console.log(qty === "3");
console.log(qty == 3);

// Conditional statements
let delivery = 10;

if (subTotal > 100) {
    delivery = 0;
    console.log(`The total price of ${stallName} is ${subTotal} and delivery is free`);
} else if (subTotal <= 50) {
    delivery = 10;
    console.log(`The total price of ${stallName} is ${subTotal} and delivery is ${delivery}`);
}

const total = subTotal + delivery;

console.log(`The total price of ${stallName} is ${total}`);

// For loop
for (let i = 0; i < 5; i++) {
    console.log(`The value of i is ${i}`);
}

// Function to calculate the total
const calculateTotal = (subTotal) => {
    let delivery = 10;

    if (subTotal >= 100) {
        delivery = 0;
    } else if (subTotal >= 50) {
        delivery = 5;
    }

    return subTotal + delivery;
};

// Function to format Ghana Cedis
const formatCedis = (amount) => {
    return `GH₵${amount.toFixed(2)}`;
};

console.log(calculateTotal(75));                 // 80
console.log(calculateTotal(25));                 // 35
console.log(formatCedis(calculateTotal(125)));   // GH₵125.00

// Arrays
const menu = [
    { id: 1, name: "Jollof", price: 25 },
    { id: 2, name: "Waakye", price: 20 },
    { id: 3, name: "Banku with Okro", price: 30 }
];

let order = [];

console.log(menu[0].name);

menu[1].price = 22;

console.log(menu.length);

order.push(menu[0]);

console.log(order);

// For...of loop
for (const dish of menu) {
    console.log(dish);
}

// Map: extract dish names
const names = menu.map((item) => item.name);

// Filter: find dishes within a budget of 25
const budget = menu.filter((item) => item.price <= 25);

// Find: find a dish using its ID
const banku = menu.find((item) => item.id === 3);

// Reduce: calculate order subtotal
const orderSubtotal = order.reduce((sum, item) => sum + item.price, 0);

console.log(formatCedis(calculateTotal(orderSubtotal))); 

// Destructuring: pull values out of an object
const { name: dishName, price: dishPrice } = menu[0];

console.log(dishName, dishPrice);

// Spread: build a new order
function addToOrder(item) {
    order = [...order, item];
}

addToOrder(menu[1]);

// Default parameter
const welcome = (customer = "friend") => `Welcome, ${customer}!`;

console.log(welcome());
console.log(welcome("Joe"));

// Optional chaining: a dish that doesn't exist
console.log(menu.find((i) => i.id === 9)?.name);

// DOM manipulation
// These elements must exist in your HTML file.

const title = document.querySelector("#stall-name");
const menuEl = document.querySelector("#menu");
const orderEl = document.querySelector("#order");
const totalEl = document.querySelector("#total");

if (title && totalEl) {
    title.textContent = stallName;
    title.classList.add("text-teal-700", "font-bold");
    totalEl.textContent = formatCedis(0);
}
