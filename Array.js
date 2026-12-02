let names = ["Ayomi", "Ayo", "Victor", "Juwon", "Praise"]

console.log(names[3])
console.log(names.length)

//array methods
/* pop, push, shift, unshift, join, forEach, indexOf & lastIndexOf,  */
console.log(names.pop()) // Removes the last element from an array
console.log(names.push("Juwon")) // Adds a new element to an array (at the end):
console.log(names.unshift("Jeff")) // Adds a new element to an array (at the beginning)
console.log(names.shift()) //  Removes the first array element and "shifts" all other elements to a lower index
console.log("This is the new names list : " + names)


// Higher order array methods
const products = [
    {name: "Rice", price: 45000, inStock: true},
    {name: "Beans", price: 12000, inStock: false},
    {name: "Garri", price: 8000, inStock: true},
    {name: "Yam", price: 6500, inStock: true}
];

// forEach calls a function for each array element
products.forEach(p => {
    console.log(p.name);
}); // Rice, Beans,Garri, Yam

products.forEach(p => {
    console.log(p.inStock === true);
});

// You also get the position (index):
products.forEach((p, i) => {
    console.log(`${i + 1}. ${p.name}`);
}); 
// 1. Rice 2. Beans 3. Garri 4. Yam


let arrOfNums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
arrOfNums.forEach(num => {
    console.log(num * 2);
});




// Map Methods: extracts a part of a string and returns the extracted 
// part in a new string
const getAllNamesOfProducts = products.map(p => p.name)
const getAllPricesOfProducts = products.map(p => {
    return p.price
})
console.log(getAllNamesOfProducts)
console.log(getAllPricesOfProducts)


const multiply = arrOfNums.map(num => num * 2)
console.log(multiply)

// CLASSWORK
// const names1 = ["Esther", "Blessing", "Steph", "Aanu"] 
// const appendName = names1.map(names1 => `NIIT_IKD_${names1}`)
// console.log(appendName)

const places = [
    {city: "Lagos", population: 230000},
    {city: "Abuja", population: 100000},
    {city: "Abk", population: 50000},
    {city: "Ibadan", population: 12000}
]
places.map(p => {
    console.log(p.city)
})

places.map(p => {
    console.log(p.population)
})

const appendName = places.map(places => `Nigeria_${places.city}`)
console.log(appendName)



// Filter Methods
const inStockProducts = products.filter(p => p.inStock === true)
console.log(inStockProducts)

const populatedCity = places.filter((el) => {
    return el.population >= 300000
})
console.log(populatedCity)


const cheap = products.filter(p => p.price < 10000);
const available = products.filter(p => p.inStock);
const results = products.filter(p => 
    p.name.toLowerCase().includes(p.name.toLowerCase()),
);
console.log(available);
console.log(cheap);
console.log(results);


console.log("This is me testing to git!!")


