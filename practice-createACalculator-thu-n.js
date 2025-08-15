//Absolute Value Calculation: Find the absolute value of -45.67

function absoluteValue(number) {
    return Math.abs(number);
}
console.log(absoluteValue(-45.67)); //Output 45.67

//Power Calculation: Raise 5 to the power of 3

function power(x, y) {
    return Math.pow(x, y);
}
console.log(power(5, 3));

//Square Root Finder: Calculate the square root of 144

function squareRoot(number) {
    return Math.sqrt(number);
}
console.log(squareRoot(144));

//Maximum and Minimum Finder: Determine the largest and smallest
//values from [3, 78, -12, 0.5, 27]
//

let values = [3, 78, -12, 0.5, 27];
function minNumber(arr) {
    return Math.min(...arr);
}
function maxNumber(arr) {
    return Math.max(...arr)
}
console.log("Smallest value: " + minNumber(values) + "\nLargest value: " + maxNumber(values));

// Random Number Generator: Generate a random number between 1 and 50
//Snippet from Lesson 2: "Combining Math.random() with Math.floor(), 
//we can create a function to randomly select..., regardless of...size".
//
function randNumGen() {
    return Math.floor(Math.random() * 50);
}
console.log(randNumGen());

//Custom Rounding: Round 23.67891 to 2 decimal places.

function customRound(number) {
    return Math.round(number * 100) / 100;
}
console.log(customRound(23.67891));

const calculatorOperation = {
    findAbsoluteValueOf: absoluteValue,
    exponentiate: power,
    findSquareRoot: squareRoot,
    findMinNum: minNumber,
    findMaxNum: maxNumber,
    randomNumber: randNumGen,
    roundTwoDecPlaces: customRound
}
console.log(calculator.findAbsoluteValueOf(-45.67));
console.log(calculator.exponentiate(5, 3));
console.log(calculator.findSquareRoot(144));
console.log(calculator.findMinNum(values));
console.log(calculator.findMaxNum(values));
console.log(calculator.randomNumber());
console.log(calculator.roundTwoDecPlaces(23.67891));