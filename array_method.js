let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

// map => create a copy of an array with the results of calling a function for every array element
// find => returns the first element in the array that satisfies the provided testing function
// filter => creates a new array with all elements that pass the test implemented by the provided function
// reduce => executes a reducer function on each element of the array, resulting in a single output value

//array_name.method(function to be executed on each element of the array)

let squaredNumbers = numbers.map(function(num){
    return num**2
})
// console.log(squaredNumbers)

let evenNumbers = numbers.filter(function(num){
    if(num % 2 === 0){
        return num
    }
})
//console.log(evenNumbers)

let evenNumbers2 = numbers.find(function(x){
    return x % 2 === 0
})
//console.log(evenNumbers2)

const arraySum = numbers.reduce(function(num, acc){
    total = acc + num
    return total
}, 0)

console.log(arraySum)


//<-- Assignment -->
// Hoisting method in js
// closure method in js
// reduce method in js