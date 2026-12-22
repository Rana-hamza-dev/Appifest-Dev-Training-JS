"use strict";
// prediction of 10 this values
// snippet 1  //this inside an object method //first console refers to the student object and the second console refers to the name property of the student object
const student = {
    name: "Alex",

    greet: function() {
        console.log(this);
        console.log(this.name);
    }
};

student.greet();

//snippet 2 // this inside a regular function // this is calling  showthis directly in strict mode so it will give undefined
"use strict";

function showThis() {
    console.log(this);
}

showThis();
// snippet 3 // this inside the arrow function // this inside an arrow function refers to the enclosing lexical context, which is the global object in this case
const user = {
    name: "Sarah",

    greet: () => {
        console.log(this);
        console.log(this.name);
    }
};

user.greet();
// snippet 4 // function inside the object method // this will print undefined bcz of the use strict
const employee = {
    name: "Alex",

    greet: function() {
        function showThis() {
            console.log(this);
        }

        showThis();
    }
};

employee.greet();
//snippet 5 // this inside the arrow function inside the object method // this will print the employee object bcz of the arrow function
const employee2 = {
    name: "Alex",

    greet: function() {
        const showThis = () => {
            console.log(this.name);
        };

        showThis();
    }
};

employee.greet();

// snippet 6 // detached method
"use strict";

const user2 = {
    name: "Sarah",

    greet: function() {
        console.log(this.name);
    }
};

const sayHello = user.greet;

sayHello();