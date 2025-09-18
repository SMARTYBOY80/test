const prompt = require('readline-sync');

function clacHypotenuse(a, b) {
    a = prompt.question("Enter length of side a: ");
    b = prompt.question("Enter length of side b: ");
    const c = Math.sqrt(a * a + b * b);
    console.log(`The length of the hypotenuse is: ${c}`);
}

clacHypotenuse();
