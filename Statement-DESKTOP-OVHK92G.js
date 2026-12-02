/*
Conditional Statements: If(works if a statement is true), Else if() is an alternative statement, Else works if a statement is false
Loops: for loop, do-while loop, while loop
*/

let score = 75
if (score >= 75) {
    console.log("Pass")
}
else{
    console.log("Fail")
}

const userName = "Shina"
const password = "1234"

if (userName === "Shina" && password === "1234"){
    console.log("Access granted!");
} else if(userName === "Shina" && password !== "1234"){
    console.log("Invalid password");
    } else if(userName !== "Shina" && password === "1234"){
    console.log("Invalid userName");
} else {
    console.log("Access denied!");
}



const pin = "1234"
if (pin === "1234") {
    console.log("Transcation succesful")
} else {
    console.log("Transcation unsuccessful")
}




