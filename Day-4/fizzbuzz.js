
const start = 1;
const end = 30;

try {
    // Input validation **use of not is done to not let the error thrown
    if (!Number.isInteger(start) || !Number.isInteger(end)) {
        throw new TypeError("Start and end must be integers.");
    }
    // range check so the inputs must be within range of 1 to 30
    if (start < 1 || end < start) {
        throw new RangeError("Invalid range. End must be greater than or equal to start, and start must be at least 1.");
    }

    // FizzBuzz logic
    for (let i = start; i <= end; i++) {
        // fizzbuzz condition is on top as it is the most specific condition, then fizz and buzz conditions are checked
        if (i % 3 === 0 && i % 5 === 0) {
            console.log("FizzBuzz");
        }
        else if (i % 3 === 0) {
            console.log("Fizz");
        }
        else if (i % 5 === 0) {
            console.log("Buzz");
        }
        else {
            console.log(i);
        }
    }
}
catch (error) {
    console.log("Error:", error.message);
}
