// let x = 50
// let y = 10

// console.log(x - y)
// console.log(x + y)
// console.log(x/y)
// console.log(x * y)
// console.log(x%y)
// console.log(typeof("5" + 2))

// let a = 30
// let b = 15
// let c = 5

// let g = a + b - c
// let k = a - b + c
// let l = a / b % c

// console.log(g)
// console.log(k)
// console.log(l)



//Number methods
let num = "42px"
console.log(Number("42")) // Converts js variables to a number
console.log(Number(num))
console.log(parseInt(num)) // Parses a string and returns a whole number
console.log(parseFloat("3.5kg")) // Parses a string and returns a number
console.log(String(42))
console.log(Number.isNaN("42")) // Returns true if the value is Not A Number.

console.log(3.14159.toFixed(2)) // Returns a string, with the number written with a specified number of decimals
console.log((1250000).toLocaleString())
console.log(Number.isInteger(4.2)) // Returns true if the value is an integer
console.log((42).toString()) // Returns a number as a string

//Maths
Math.round(4.5) // 5    Returns x rounded to its nearest whole number
Math.floor(4.9) // 4    Round down regardless of decimal value
Math.ceil(4.1) // 5     Rounds up regardless of decimal value
Math.trunc(-4.7) // -4  Removes the decimal part of a number and returns the integer part
Math.abs(-7) // 7       Returns the absolute value of a number
Math.max(3, 9, 2) // 9  Returns the biggest value of all numbers passed as parameters
Math.min(3, 9, 2) // 2  Returns the smallest value of all numbers passed as parameters
Math.sqrt(16) // 4      Returns the square root of a number
Math.pow(2, 3) // 8      Returns the value of x to the power of y


const roll = Math.floor(Math.random() * 6) + 1;
console.log("This is the dice num " + roll)
// A random item from an array
const tips = ["Drink water", "Take a break", "Stretch"]
const pick = tips[Math.floor(Math.random() * tips.length)]
