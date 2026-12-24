//snippet 1
console.log("A");

setTimeout(() => {
    console.log("B");
}, 0);

console.log("C");

Promise.resolve().then(() => {
    console.log("D");
});

console.log("E");
//prediction
/*  A
    C
    E
    D
    B
*/
//snippet 2
console.log("Start");

setTimeout(() => {
    console.log("Timer 1");
}, 0);

Promise.resolve().then(() => {
    console.log("Promise 1");
});

setTimeout(() => {
    console.log("Timer 2");
}, 0);

Promise.resolve().then(() => {
    console.log("Promise 2");
});

console.log("End");
//prediction
/* 
start
end
promise1
promise2
timer1
timer2
*/
//snippet 3
console.log("A");

Promise.resolve().then(() => {
    console.log("B");

    setTimeout(() => {
        console.log("C");
    }, 0);

    Promise.resolve().then(() => {
        console.log("D");
    });
});

setTimeout(() => {
    console.log("E");
}, 0);

console.log("F");
//prediction
/*  
A
F
B
D
E
C
*/
//snippet 4
console.log("Start");

setTimeout(() => {
    console.log("Timer");

    Promise.resolve().then(() => {
        console.log("Promise inside timer");
    });
}, 0);

Promise.resolve().then(() => {
    console.log("Promise 1");
});

Promise.resolve().then(() => {
    console.log("Promise 2");
});

console.log("End");
//prediction
/* 
Start
end
Promise inside timer
promise 1
promise 2
timer
*/ // wrong prediction
//snippet 5
console.log("A");

setTimeout(() => {
    console.log("B");

    setTimeout(() => {
        console.log("C");
    }, 0);

    Promise.resolve().then(() => {
        console.log("D");
    });
}, 0);

Promise.resolve().then(() => {
    console.log("E");
});

console.log("F");
//prediction
/* 
A
F
D
E
B
C
*/ // wrong prediction
//snippet 6
console.log("Start");

Promise.resolve().then(() => {
    console.log("Promise 1");

    setTimeout(() => {
        console.log("Timer 1");
    }, 0);
});

setTimeout(() => {
    console.log("Timer 2");

    Promise.resolve().then(() => {
        console.log("Promise 2");
    });
}, 0);

console.log("End");
//prediction
/* 
start
end
Promise 1
timer1
timer2
promise2

*/  // wrong prediction

//snippet 7
console.log("A");

Promise.resolve()
    .then(() => {
        console.log("B");
        return "C";
    })
    .then((result) => {
        console.log(result);
    });

setTimeout(() => {
    console.log("D");
}, 0);

console.log("E");
//prediction
/* 
A
E
B
C
D
*/  
//snippet 8
console.log("Start");

setTimeout(() => {
    console.log("Timer 1");

    Promise.resolve().then(() => {
        console.log("Promise 1");
    });
}, 0);

Promise.resolve().then(() => {
    console.log("Promise 2");

    setTimeout(() => {
        console.log("Timer 2");
    }, 0);

    Promise.resolve().then(() => {
        console.log("Promise 3");
    });
});

console.log("End");
//prediction
/*  
start
end
promise2
timer1
promise1
promise3
timer2
*/ // wrong prediction