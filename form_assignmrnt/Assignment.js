// Alert
alert("Shina Ayomi");

// Age in a variable
let age = 18
console.log(`I am ${age} years old`);

// Function isEven
function isEven(n) {
    return n % 2 === 0;
}
console.log(isEven(4));
console.log(isEven(5));

// Button that changes the page's background color when clicked
document.querySelector("#colorBtn").addEventListener("click", () => {
    document.body.style.backgroundColor = "grey";
});
// Button greet the user
const input1 = document.querySelector("#nameInput");
const output1 = document.querySelector("#nameOutput");
document.querySelector("#greetBtn").addEventListener("click", () => {
    output1.textContent = `Hello, ${input1.value}!`;
});
// Dark Mode
document.getElementById("darkModeBtn").addEventListener("click", () => {
    document.body.classList.toggle("DarkMode");
});