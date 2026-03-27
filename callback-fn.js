//callback that is taken as an argument to another function and is executed after some operation has been completed

const greetUser = (name, callbackfn) => {
    console.log(`Welcome ${name}`)
    callbackfn()
}

function sayGoodBy(){
    console.log("Good bye")
}
greetUser("Daniel", sayGoodBy)

//callback function => sayGoodBy
//arrow function => greetUser
//function declaration => sayGoodBy
//higher order function => greetUser function ans an argument to another function