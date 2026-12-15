// example 1 of the hoisting prediction
console.log(name);

var name = "Alex";
// correctly predicted output: undefined

// example 2 of the hoisting prediction
console.log(age);

let age = 23;
// correctly predicted output: ReferenceError: Cannot access 'age' before initialization

// example 3 of the hoisting prediction
greet();

function greet() {
    console.log("Hello!");
}
// correctly predicted output: Hello!

// example 4 of the hoisting prediction
console.log(country);

const country = "Pakistan";
// correctly predicted output: ReferenceError: Cannot access 'country' before initialization

// exapmle 5 of the hoisting prediction
greet();

var greet = function() {
    console.log("Hello!");
};
// didnt correctly predicted that one as i assumed it will print hello but it is actually a type error