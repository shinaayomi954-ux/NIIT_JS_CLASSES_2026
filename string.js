let textString = " Hello World "
/*method
  toUpperCase
  toLowerCase
  trim
  concat
  charAt(): returns the character at a specified index 
  (position) in a string and at(): returns the character at a specified 
  index (position) in a string
  Slice: extracts a part of a string and returns the extracted part in a new string
  subString: extracts characters from start to end
  trim: removes whitespace from both sides of a string
  trimStart: removes whitespace from the beginning of a string
  trimEnd: removes whitespace from the end of a string

*/

/* let caps = textString.toUpperCase()
let lows = textString.toLowerCase()
let fullLen = textString.length
let trimmedStart = textString.trimStart()
let trimmedEnd = textString.trimEnd()
let trimmed = textString.trim
let trimmedLen = trimmed.length
let searchStr = textString.includes("Hello")
console.log(caps)
console.log(lows)
console.log(fullLen)
console.log(trimmed)
console.log(trimmedLen)
console.log(searchStr)
*/


// SENTENCE 
// let firstName = "Shina"
// let lastName = "ShinaX"
// let fullName = firstName + lastName
// let sentence = `Her first name is ${firstName} and her last name is ${lastName}`
// console.log(fullName)
// console.log(sentence)

// let studentName = "Shina-Ayomi"
// let course = "JavaScript"
// let tutorName = "Mr. David"
// let sentence = `My name is ${studentName} and I just started taking ${course}, I am being taught by ${tutorName}`
// console.log(studentName)
// console.log(course)
// console.log(tutorName)






/* let signUpPasswprd = "Esther1234 "
let savedPassword = signUpPasswprd.trim()
let signInPassword = "Esther1234 "
if (savedPassword === signInPassword) {
    console.log("Login Successful")
}
else {
    console.log("Login Failed")
}
 */





/* const s = "I love JavaScript";
s.includes("love") 
s.startsWith("I")
s.endsWith("JavaScript")
s.indexOf("love")
s.lastIndexOf("a")
console.log(s.includes("love"))
console.log(s.startsWith("I"))
console.log(s.endsWith("JavaScript"))
console.log(s.indexOf("love"))
console.log(s.lastIndexOf("a"))
*/





// let fullName = "Olulawal ShinaAyomi Ahmad"
// let firstName = fullName.slice(0, 7)
// let lastName = fullName.slice(-4)
// let middleAndLastName = fullName.slice(6)
// let middleName = fullName.substring(9, 19)
// console.log(firstName)
// console.log(lastName)
// console.log(middleAndLastName)
// console.log(middleName)


// let article = "Esther is a woman, Esther loves reading, Esther can teach"
// let replacing = article.replace("Esther", "She")
// let replacingAll = article.replaceAll("Esther", "She")
// let cutString = article.slice(20)
// let replaceSome = cutString.replaceAll("Esther", "She")
// console.log(replaceSome)
// console.log(replacing)
// console.log(replacingAll)  



// let christmasCheer = "Ho"
// let repeatCheer = christmasCheer.repeat(5)
// console.log(repeatCheer)



//Split, join concat
const myFullName = "Shina Ayomi"
let commaSplit = myFullName.split("-")
let spaceSplit = myFullName.split(" ")
let dashSplit = myFullName.split("-") 
console.log(commaSplit)
console.log(spaceSplit)
console.log(dashSplit)


let newString = "She is a nice girl but she can be mean sometimes"
let splitString = newString.split("she")










let panlidromeWord = "madam"
let reverseString = panlidromeWord.split("").reverse().join("")
if (panlidromeWord === reverseString) {
    console.log("This is a panlidrome")
} else {
    console.log("This is not a palidrome")
}
console.log(reverseString)


function panlidrome(word) {
    let reverseWord = word.split("").reverse().join("")

    if (word === reverse) {
        console.log("This is a palidrome")
    } else {
        console.log("This is not a palidrome")
    }
    console.log(reverseWord)
}


console.log("This is me testing to git!!")
