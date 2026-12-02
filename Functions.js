/*Functions are block of reusable codes that are used
to carry out reasonable task
A function can accept many parameters
function greet (parameters) {}

Parameters are expected values
Params: expected values
Args: Values
*/
     


// Function without parameter
// function greet(){
//     alert("Hello world")
//     console.log("Hello world");
// }

// greet()



// //Function with parameters
// function greeting(name){
//     alert(`Hello ${name}`)
//     console.log(`Hello ${name}`);
// }
// greeting("Juwon");


// Adding of numbers 
// function addTwoNumbers(x,y) {
//     console.log(x + y)
// }
// addTwoNumbers(10, 20)
// addTwoNumbers(2, 3)
// addTwoNumbers(25, 30)


/*function multiplyTwoNumbers(x,y) {
    console.log(x * y)
}
multiplyTwoNumbers(15, 3)


function moduloTwoNumbers(x,y) {
    console.log(x % y)
}
moduloTwoNumbers(15, 3)


function subtractTwoNumbers(x,y) {
    console.log(x - y)
}
subtractTwoNumbers(15, 3)


function divideTwoNumbers(x,y) {
    console.log(x / y)
}
divideTwoNumbers(15, 3)
*/


/*Arrow function*/
// const arr = (name, course) => {
//     console.log(`My name is ${name} and I am taking $
//     {course}`);
// };
// arrFunc("Ife", "Javascript")

// const getGrade = (score) => {
//     if(score >= 70){
//         console.log(`With your score of ${score}, your grade is A`);
//     } else if(score >= 60) {
//         console.log(`With your score of ${score}, your grade is B`);
//     } else if(score >= 50) {
//          console.log(`With your score of ${score}, your grade is C`);
//     } else {
//         console.log("Please retake your exam");
//     }
// };
// getGrade(20)
// getGrade(60)
// getGrade(15)


const examScore = (name, score) => {
       if(score >= 70){
        console.log(`your name is ${name}. With your score of ${score}, your grade is A`);
    } else if(score >= 60) {
        console.log(`Your name is ${name}. With your score of ${score}, your grade is B`);
    } else if(score >= 50) {
         console.log(`Your name is ${name}. With your score of ${score}, your grade is C`);
    } else {
        console.log(`Please retake your exam ${name}`);
    }
};
examScore("Shina", 90)
examScore("Ahmad", 100)
examScore("Mic", 69)























