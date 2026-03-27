//--variables => named storage location for data--
//--variable declaration => let or const--

let name = "Daniel"
//console.log

const discount = 10

console.log(discount)
console.log(name)


//-----ASSIGNMENT-----//

//--Naming variables in JS => Assignment--
//1. Basic Rules
//Must start with: A letter (a–z, A–Z), An underscore (_)----, A dollar sign ($)
let student;
let _total;
let $price;


//2. Cannot Use Reserved Keywords
//Avoid using JavaScript keywords as variable names
//Examples: class, function, return
//Invalid:
let className; // use alternative naming


//3. Case Sensitivity
//JavaScript is case-sensitive
let age = 20;
let Age = 30; // different variable


//4. Use Meaningful Names
//Choose descriptive variable names
let FirstName;
let totalAmount;
let isLoggedIn;


//5. Use camelCase
//Start with lowercase, capitalize next words
let lastName;
let accountBalance;
let totalSavingsAmount;


//6. Avoid Spaces
//Do not use spaces in variable names
//Invalid:
//let user name;
//Valid:
let firstName;


//7. Constants in UPPERCASE
//Use uppercase for constant values
const PI = 3.14;
const MAX_USERS = 100;

//8. Snake_Case(separated by underscores)
const TOTAL_SAVINGS_AMOUNT = 5000;