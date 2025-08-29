/* ===========================
   Part 1: JavaScript Basics
=========================== */

// Variable declarations
let name = "Faisal";
let age = 25;

// Conditional example
if (age >= 18) {
    document.getElementById("part1-output").textContent = name + " is an adult.";
} else {
    document.getElementById("part1-output").textContent = name + " is a minor.";
}

/* ===========================
   Part 2: Functions
=========================== */

// Function 1: Sum of two numbers
function sum(a, b) {
    return a + b;
}

// Function 2: Greeting message
function greet(userName) {
    return "Hello, " + userName + "!";
}

// Display function outputs
let part2Output = "Sum of 5 + 10 = " + sum(5, 10) + " | " + greet(name);
document.getElementById("part2-output").textContent = part2Output;

/* ===========================
   Part 3: Loops
=========================== */

// Loop 1: For loop
let part3List = document.getElementById("part3-output");
for (let i = 1; i <= 5; i++) {
    let li = document.createElement("li");
    li.textContent = "Item " + i;
    part3List.appendChild(li);
}

// Loop 2: While loop
let j = 1;
while (j <= 3) {
    let li = document.createElement("li");
    li.textContent = "While Loop Item " + j;
    part3List.appendChild(li);
    j++;
}

/* ===========================
   Part 4: DOM Manipulation
=========================== */

// DOM Interaction 1: Change text
document.getElementById("change-text-btn").addEventListener("click", function() {
    document.getElementById("dom-text").textContent = "Text has been changed!";
});

// DOM Interaction 2: Toggle color
document.getElementById("toggle-color-btn").addEventListener("click", function() {
    document.getElementById("dom-text").classList.toggle("red");
});

// DOM Interaction 3: Create dynamic list
let dynamicList = document.getElementById("dynamic-list");
for (let k = 1; k <= 5; k++) {
    let p = document.createElement("p");
    p.textContent = "Dynamic List Item " + k;
    dynamicList.appendChild(p);
}
