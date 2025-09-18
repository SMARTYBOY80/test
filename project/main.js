const prompt = require('readline-sync');

// TODO: pull in questions from questions.json



// Player Object

class Player {
    constructor(name){
    this.name = name;
    this.postion = 7;
    this.money = 0;
    }

    // get functions being used to ensure encapsulation
    getName() {
        return this.name;
    }

    getPosition() {
        return this.position;
    }

    getMoney() {
        return this.money;
    }

    correctAnswer() {
        this.position -= 1;
    }

    wrongAnswer() {
        pass;
    }

    moneyBuilderCorrect() {
        this.money += 100;
    }

    moneyBuilderWrong() {
        pass;
    }
}

// Chaser Object

class Chaser {
    constructor(name, losePrecentage){

    this.name = name
    this.losePrecentage = losePrecentage

    this.position = 10;
    }

    getPosition() {
        return this.position;
    }

    chaserCorrect() {
        this.position -= 1;
    }

    chaserWrong() {
        pass;
    }

    getLosePrecentage(){
        return this.losePrecentage
    }

    chaserQuestion() {
        let randNum = Math.floor(Math.random() * 100);

        if (randNum < 100 - this.losePrecentage) {
            return false;
        }
        return true;
    }
}


// game loop

function gameLoop(player){
    // TODO add full game fuctionality 

}

// Main


function main(){
    // TODO pull in questions

    // Initilize Player

    console.log(`Welcome to The 'Enter Uncopyrighted Name here'`)
    const contestent = new Player(prompt.question(`What is your name?`))

    console.log(`Welcome ${contestent.getName()} Which Chaser would you like to play?`)
    
    let chaserChoice = prompt.question(`We have [A]'eneter name' or the smart [B]'enter name' or the brillant [C]'enter name' or the amazing [D]'enter name'
        would you like to play chaser A,B,C or D`)
    let chaser
    switch(chaserChoice){
        case 'A':
            chaser = new Chaser('enter name', 40)
            break;
        case 'B':
            chaser = new Chaser('enter name', 30)
            break;
        case 'C':
            chaser = new Chaser('enter name', 20)
            break;
        case 'D':
            chaser = new Chaser('enter name', 10)
            break;            
    }

    console.log(chaser.getLosePrecentage())

}

main()