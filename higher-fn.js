//Higher order function => A function that takes another function as an argument or returns a function as a result
let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

let oddNumbers = numbers.filter(function(num){
    if(num % 2 !== 0){
    return num    
    }

    
})

console.log(oddNumbers)

let square = numbers.map(x => x**2)
console.log(square)