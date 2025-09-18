//1

const prompt = require('readline-sync');

for(let i = 1; i <= 5; i++){
    let row = ''
    for(let j = 1; j <= 5; j++){
        row += `${i * j}\t`
    }
    console.log(row)
}

// 2

let userNumber = Number(prompt.question(`enter the height:`))

for(let i = 1; i <= userNumber; i++){
    let row = ''
    for(let j = 1; j <= i; j++){
        row += `*`
    }
    console.log(row)
}

// 3


userNumber = Number(prompt.question(`enter the height:`))

for(let i = userNumber; i > 0; i--){
    let row = ''
    for(let j = 1; j <= i; j++){
        row += `*`
    }
    console.log(row)
}

// 4


for(let i = 0; i < 8; i++){
    let row = ''
    for(let j = 0; j < 8; j++){
        if (j % 2 === 0) {
            row += `W`
        } else {
            row += `*`
        }
    }
    console.log(row)
}

// 5


let sizeOfTree = Number(prompt.question(`enter the size of the tree:`))
let amountOfspace = sizeOfTree * 2 +1
let amountOfAstricks = 0
for(let rowLoop=0; rowLoop <= sizeOfTree; rowLoop++){
    let row = ''

    for(let columLoop = 0; columLoop <= amountOfspace; columLoop++){

        if (amountOfspace-(amountOfAstricks + columLoop) > 0){
            row+= ' '
        }
        else{
            row += '*'
        }

    }

    console.log(row)
    amountOfAstricks += 2
    amountOfspace += 1
}

