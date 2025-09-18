const prompt = require('readline-sync')

let tempSeconds = Number(prompt.question("enter an amount of seconds?:"));

let totalSeconds = tempSeconds % 60


let tempMinutes = Math.floor(tempSeconds / 60)

let totalMinutes = tempMinutes % 60

let tempHours = Math.floor(tempMinutes / 60)

let totalHours = tempHours % 60


// compute string

let finalSting = "The total amount of time you entered was"

if(tempSeconds >= 1){
    if(tempMinutes >= 1){
        if(tempHours >= 1){
            finalSting += ` ${totalHours} hours,`
        }
    finalSting += ` ${totalMinutes} minutes and`
    }
    finalSting += ` ${totalSeconds} seconds`
}
else{
    finalSting = `the total amount of seconds you entered was ${totalSeconds}`
}

console.log(finalSting)
