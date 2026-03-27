//scope => vaiables => where variables are accessed

//TYPES OF SCOPE
//1. Global Scope => variables declared outside of any function or block, accessible anywhere in the code
//2. Local Scope => variables declared inside a function, accessible only within that function
//3. Block Scope => variables declared inside a block (e.g., if statement, for loop), accessible only within that block

//Global Scope
//let name = "Daniel";
//console.log(name)

//function greet(){
    //let role = "Software Developer"
    //console.log(`How are you ${name} you are a ${role}`)
//}
//greet()

//nsole.log("This is the global scope, I can access name: ")
//console.log(name)
//
//console.log("this is the local scope, I cannot access role: ")
//console.log(role)

age = 20

if(age >18){
    let status = "Adult"
    console.log(status)
}else{
    console.log(`You are a child`)
}

console.log(status)