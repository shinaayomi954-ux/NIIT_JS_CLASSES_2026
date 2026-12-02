// A1 remove the extra spaces from both ends
const name = " Chidinma Okafor"
console.log(name.slice(0, 18))

// A2 print word in uppercase
const word = "javascript"
let caps = word.toUpperCase()
let wordLen = word.length
console.log(caps, wordLen)


// A3 print the first character and last character without using a loop charAt and at
const city = "Lagos"
console.log(city.slice(-1, 5))

// A4 
const sentence = "Welcome to TechCrush"
sentence.includes("Tech")
console.log(sentence.includes("Tech"))

// A5
const file = "resume.pdf"
console.log(file.endsWith(".pdf"), file.startsWith("cv"))

// A6
const phrase = "I love coding"
console.log(phrase.indexOf("love"))

// A7
let str = "Ha"
console.log(str.repeat(3))

// A8 use slice to print "Script" and substring to print "Java"
const text = " JavaScript"
console.log(text.slice(5, 11))
console.log(text.substring(0,5))

// A9
const email = "Esther.Ogbu@Gmail.com"
let lows = email.toLowerCase()
console.log(lows)

// A10
// const userName = "Ngozi Adaeze Bello"
// console.log(split("-"), at(-1), toLowerCase())\


// A11
let name1 = "Tunde Bakare"
console.log()

// A12
const msg = "I am a fronted developer"
console.log(msg.replace("fronted", "frontend"))

// A13
const phone = "0803-123-4567"
console.log(phone.replaceAll("-", ""))

// A14
const acc = "0123456789"



// A15. Word counter
const sentence1 = "Backend development is fun";
console.log(sentence.split(" ").length); 

// A16. Reverse a string
const reversed = "hello".split("").reverse().join("");
console.log(reversed); 

// A17. Capitalise
const lower = "nigeria";
const capitalised = lower[0].toUpperCase() + lower.slice(1);
console.log(capitalised); 

// A18. Truncate
const bio = "I am a software engineer who loves building products";
const truncated = bio.slice(0, 20) + "...";
console.log(truncated); // 



