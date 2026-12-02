// 1. Even and Odd Numbers
function checkNumber(number) {
    if (number % 2 === 0) {
        console.log(`${number} is an Even Number`)
    } else {
        console.log(`${number} is an Odd Number`)
    }
}
checkNumber(4)
checkNumber(10)
checkNumber(69)

// 2. Check Value
function checkValue(number) {
    if (number > 0) {
        console.log(`${number} is Positive`)
    } else if (number < 0) {
        console.log(`${number} is Negative`)
    } else {
        console.log(`${number} is Zero`)
    }
}
checkValue(1)
checkValue(-2)
checkValue(0)

// 3. Age Eligibilty Checker
function checkEligibility(age) {
    if (age >= 18) {
        console.log("You are eligible to vote")
    } else {
        console.log("You are not eligible to vote")
    }
}
checkEligibility(19)
checkEligibility(12)

// 4. Simple Calculator
function calculate(num1, num2, operator) {
    if (operator === "+") {
        return num1 + num2;
    } else if (operator === "-") {
        return num1 - num2;
    } else if (operator === "*") {
        return num1 * num2
    } else if (operator === "/") {
        if(num2 === 0) {
            return "Cannot be divided by zero";
        }
        return num1 / num2;
    }
    else {
        return "Invalid operator";
    }
}
console.log(calculate(44, 20, "+"))
console.log(calculate(44, 20, "-"))
console.log(calculate(44, 20, "*"))
console.log(calculate(44, 20, "/"))

// 5. Discount Calculator
function calculateDiscount(price) {
    if (price > 50000) {
        return price- (price * 0.10);
    }
    else if (price >= 20000) {
        return price - (price * 0.05);
    } else {
        return price;
    }
}
console.log(calculateDiscount(60000));
console.log(calculateDiscount(30000));
console.log(calculateDiscount(150000));

// 6. Employee Bonus Calculator
function calculateBonus(x, y) {
    if (x > 100000 && y >= 5) {
        return x * 0.20;
    } else if (x > 10000 || y >= 5) {
        return x * 0.10;
    } else {
        return 0;
    }
}
console.log(calculateBonus(7750000, 6))
console.log(calculateBonus(13000, 4))
console.log(calculateBonus(90000, 3))

// 7.  AATM Withdrawal System
function withdrawMoney(balance, amount) {
    if (amount <= 0) {
        return "Invalid withdrawal amount";
    } else if (amount > 100000) {
        return "Insufficient limit exceeded"
    } else if (amount > balance) {
        return "Insufficient funds";
    } else {
        return balance- amount
    }
}
console.log(withdrawMoney(20000, 60000))
console.log(withdrawMoney(50000, 90000))
console.log(withdrawMoney(70000, 150000))


