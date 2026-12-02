// CALLBACK Function
// CallBack Function: Is a function passed as an argument to another function, which is then executed (or "called back") 
// at a later point in time to complete a specific task
function doHomework(subject, whenDone) {
    console.log(`Doing ${subject} homework...`);
    whenDone();  // call it back!
}


function celebrate() {
    console.log("Done! Time to play.")
}

doHomework("maths", celebrate); // no () on celebrate!

// Or write the callback right there:
doHomework("English", () => console.log("Yay!"))


// A function that takes a function = higher-order
function calculate1(a, b, operation) {
    return operation(a, b)
}
console.log(calculate1(5, 3, (x, y) => x + y));  // 8
console.log(calculate1(5, 3, (x, y) => x * y)); // 15
console.log(calculate1(5, 3, (x, y) => x - y)); // 2



function appendName(name, append) {
    return append(name)
}
console.log(appendName("Esther", () => "NIIT IKD" + " Esther"))
console.log(appendName("Sewa", () => "IKJ" + " Sewa"))
console.log(appendName("Enzoo", () => "LEKKI" + " Enzoo"))



// Class-Work
function calculate2(x, y, z, operation) {
    return operation(x, y,z)
}
console.log(calculate2(5, 3, 2, (x,y,z) => x + y - z));
console.log(calculate2(5, 3, 2, (x,y,z) => x / y * z));
console.log(calculate2(5, 3, 2, (x,y,z) => x * y % z));