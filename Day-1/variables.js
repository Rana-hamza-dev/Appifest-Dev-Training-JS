// declaring a variable using var ** snippet 1 **
var name = "alex";
console.log(name);
// reassigning a let variable ** snippet 2 **
let age = 22;
age = 23;
console.log(age);// wont use let again as let dont allow redeclaration 
// declaring a variable using const ** snippet 3 **
const country = "Germany";
console.log(country);
//reassigning a var variable ** snippet 4 **
var city = "Cologne";
city = "Frankfurt";
console.log(city);
//redeclaring a var variable ** snippet 5 **
var points = 100;
var points = 500;
console.log(points);//can use the var keyword again as var allows redeclaration
//redclaring a let variable **note that this will throw an error if uncommented **snippet 6 **
//let score = 100;
//let score = 500;
//console.log(score);
//modification of a const object as variable cannot be reassgined but the properties of the object can be modified ** snippet 7 **
const student = {
    name: "sarah",
    age: 20
};
student.age = 21;
console.log(student.age);
// reassigning a const variable **note that this will throw an error if uncommented ** snippet 8 **
//const language = "Persian";
//const language = "Duetsch";
//block scope with let and const **it will throw a reference error if uncommented ** snippet 9 **
if(true){
    let fruit = "orange"
}
console.log(fruit);//fruit is not defined ** same thing will happen if we use const instead of let **
// block scope with var ** snippet 10 **
if(true){
    var fruit = "orange";
}
console.log(fruit);