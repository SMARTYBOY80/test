//1

const prompt = require('readline-sync')

let question = prompt.question(`enter a number between 1 and 10:`)

if( question <= 10 && question >= 1){
    console.log(`well done` )
}
else{
    console.log(`you got it wrong`)
}


// 2

let monthNumber = Number(prompt.question(`enter a month number:`))

if(!isNaN(monthNumber) && monthNumber <= 12 && monthNumber >= 1){
    switch(monthNumber){
        case 12:
        case 1:
        case 2:
            console.log(`winter`)
            break;
        case 3:
        case 4:
        case 5:
            console.log(`spring`)
            break;
        case 6:
        case 7:
        case 8:
            console.log(`summer`)
            break;
        case 9:
        case 10:
        case 11:
            console.log(`autumn`)
            break;
    }
}
else{
    console.log(`invalid month or not a number`)
}

// 3

let age = Number(prompt.question(`enter your age:`))
let height = Number(prompt.question(`enter your height in cm:`))

while(isNaN(age) || isNaN(height)){
    console.log(`invalid input please try again it must be a number`)
    age = Number(prompt.question(`enter your age:`))
    height = Number(prompt.question(`enter your height in cm:`))
}

if (age >= 12){
    if (age >= 16){
        console.log(`you can ride the rollercoaster cause your old enough`)
    }
    else{
        if(height >= 150){
            console.log(`you can ride the rollercoaster because you are tall enough`)
        }
        else{
            console.log(`you are not tall enough to ride the rollercoaster you must be over 150cm`)
        }
    }
}
else{
    console.log(`you are not old enough to ride the rollercoaster you must be over 12 years old`)
}

// switch 1

let dayNumber = Number(prompt.question(`enter a day number:`))

if(!isNaN(dayNumber) && dayNumber <= 7 && dayNumber >= 1){
    switch(dayNumber){
        case 1:
            console.log(`monday`)
            break;
        case 2:
            console.log(`tuesday`)
            break;
        case 3:
            console.log(`wednesday`)
            break;
        case 4:
            console.log(`thursday`)
            break;
        case 5:
            console.log(`friday`)
            break;
        case 6:
            console.log(`saturday`)
            break;
        case 7:
            console.log(`sunday`)
            break;
    }
}
else{
    console.log(`invalid day or not a number`)
}

// 2

console.log(`1. New Game
    2. Load Game
    3. Settings
    4. Quit`)
let menuOption = Number(prompt.question(`enter a menu option:`))
switch(menuOption){
    case 1:
        console.log(`you selected new game`)
        break;
    case 2:
        console.log(`you selected load game`)
        break;
    case 3:
        console.log(`you selected settings`)
        break;
    case 4:
        console.log(`you selected quit`)
        break;
    default:
        console.log(`invalid option`)
        break;
}

// 3 


let grade = Number(prompt.question(`enter your grade percentage:`))

switch(true){
    case (grade >= 70):
        console.log(`you got a grade A`)
        break;
    case (grade >= 60):
        console.log(`you got a grade B`)
        break;
    case (grade >= 50):
        console.log(`you got a grade C`)
        break;
    case (grade >= 40):
        console.log(`you got a grade D`)
        break;
    case (grade >= 30):
        console.log(`you got a grade E`)
        break;
    case (grade >= 0):
        console.log(`you got a grade F`)
        break;
    default:
        console.log(`invalid grade`)
        break;
}

// loops 1

const prompt = require('readline-sync')

let userNumber = Number(prompt.question(`enter a number of * you want:`))

if(isNaN(userNumber) || userNumber < 1){
    console.log(`invalid input please enter a number above 0`)
}
else{

for(let i = 1; i <= userNumber; i++){
    console.log(`*`)
}}

// 2 

let userNumber2 = Number(prompt.question(`enter how long you want the countdown to be:`))

if(isNaN(userNumber2) || userNumber2 < 1){
    console.log(`invalid input please enter a number above 0`)
}
else{
    for(let i = userNumber2; i >= 1; i--){
        console.log(i)
    }
}

// 3

let total = 0

let amounytOfNumbers = Number(prompt.question(`enter how many numbers you want to average:`))

if(isNaN(amounytOfNumbers) || amounytOfNumbers < 1){
    console.log(`invalid input please enter a number above 0`)
}
else{

    for(let i = 1; i <= amounytOfNumbers; i++){
        let tempNumber = Number(prompt.question(`enter number ${i}:`))
        while(isNaN(tempNumber)){
            console.log(`invalid input please enter a number`)
            tempNumber = Number(prompt.question(`enter number ${i}:`))
        }
        total += tempNumber
    }
    let average = total / amounytOfNumbers
    console.log(`the average is: ${average}`)
}

// 4

const randNum = Math.floor(Math.random() * 10) + 1

let userGuess = Number(prompt.question(`guess a number between 1 and 10:`))

while(userGuess !== randNum){
    console.log(`wrong guess try again`)
    userGuess = Number(prompt.question(`guess a number between 1 and 10:`))
}

//4

let string
let answer = []
for(let i = 0; i < 50; i++) {
    string = ``
    if (i % 3 === 0) {
        string += `fizz`
        }

    if (i % 5 === 0) {
        string += `buzz`
    }

    if (!string) {
        string += i
    }

    answer.push(string)
    
}
console.log(answer)