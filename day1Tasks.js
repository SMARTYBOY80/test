// 1
let num = 5
console.log(num)

console.log(num + 1)

let num2 = num * 2
console.log(num2)

// 2

const prompt = require('readline-sync');

console.log("Calculate area and perimeter of a rectangle");
let height = Number(prompt.question("Enter height: "));
let width = Number(prompt.question("Enter width: "));

let area = height * width
let perimeter = 2 * (height + width)

console.log(`Area: ${area}, Perimeter: ${perimeter}`);

// 3

console.log("Calculate diameter, circumference and area of a circle");

let radius = Number(prompt.question("Enter radius: "));

let diaCircle = 2 * radius
let curcCircle = 2 * Math.PI * radius
let areaCircle = Math.PI * radius * radius

console.log(`Diameter: ${diaCircle},\n Circumference: ${curcCircle},\n Area: ${areaCircle}`);

// 4

let name = prompt.question("Enter your name: ");
console.log(`Hello, ${name}, \n
    your name contains ${name.length} characters.\n
    The first character of your name is ${name[0]}.\n
    The last character of your name is ${name[name.length - 1]}.`);

// 5,6

let hourlyPay = Number(prompt.question("Enter your hourly pay: "));
let hoursWorked = Number(prompt.question("Enter total number of hours worked: "));
let overtimeHours = Number(prompt.question("Enter number of overtime hours worked: "));

let grossPay = hourlyPay * hoursWorked + (overtimeHours * hourlyPay * 1.5);
let netPay = grossPay * 0.80;
console.log(`Your gross pay is: ${grossPay}, \n
    your net pay is: ${netPay}.`);



