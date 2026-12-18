# Day 4 – JavaScript Notes

## 1. Conditional Statements

Conditional statements allow us to execute different blocks of code depending on whether a condition is true or false.

### if statement
Executes a block only when the condition is true.

```javascript
const age = 20;

if (age >= 18) {
    console.log("Adult");
}
```

### if...else
Executes the `if` block when true, otherwise executes `else`.

```javascript
if (age >= 18) {
    console.log("Adult");
} else {
    console.log("Minor");
}
```

### if...else if...else
Used when multiple conditions need to be checked.

```javascript
const marks = 75;

if (marks >= 90) {
    console.log("A");
} else if (marks >= 70) {
    console.log("B");
} else {
    console.log("C");
}
```

**Important:** Conditions are evaluated from top to bottom. Once a true condition is found, its block executes and the remaining conditions are skipped.

### Nested if
An `if` statement inside another `if` statement.

```javascript
const age = 22;
const hasLicense = true;

if (age >= 18) {
    if (hasLicense) {
        console.log("Can drive");
    } else {
        console.log("License required");
    }
}
```

## 2. Switch Statement

The `switch` statement checks one expression against multiple possible values.

```javascript
const day = 2;

switch (day) {
    case 1:
        console.log("Monday");
        break;

    case 2:
        console.log("Tuesday");
        break;

    case 3:
        console.log("Wednesday");
        break;

    default:
        console.log("Invalid day");
}
```

### Important keywords

- `switch`: Starts the statement.
- `case`: Defines a possible matching value.
- `break`: Exits the switch statement.
- `default`: Executes when no case matches.

**Important points:**
- Switch uses strict equality (`===`) for matching.
- Without `break`, execution continues into subsequent cases. This is called fall-through.
- `if...else if` is better for complex conditions and ranges, while `switch` is useful for checking one expression against multiple exact values.

## 3. Loops

Loops allow us to execute a block of code repeatedly.

### for loop

Used when we know how many times we want to execute something.

```javascript
for (let i = 1; i <= 5; i++) {
    console.log(i);
}
```

Structure:

```javascript
for (initialization; condition; update) {
    // Code
}
```

- Initialization: Sets the starting value.
- Condition: Determines whether the loop continues.
- Update: Changes the variable after each iteration.

### while loop

Checks the condition before executing the loop body.

```javascript
let i = 1;

while (i <= 5) {
    console.log(i);
    i++;
}
```

If the condition is initially false, the loop never executes.

### do...while loop

Executes the code at least once because the condition is checked after execution.

```javascript
let i = 1;

do {
    console.log(i);
    i++;
} while (i <= 5);
```

### for...of loop

Used to access values from iterable objects such as arrays and strings.

```javascript
const fruits = ["Apple", "Mango", "Banana"];

for (const fruit of fruits) {
    console.log(fruit);
}
```

It directly provides the values rather than their indexes.

### for...in loop

Used to iterate over the enumerable property keys of an object.

```javascript
const car = {
    brand: "Toyota",
    model: "Corolla"
};

for (const key in car) {
    console.log(key, car[key]);
}
```

Output:
```text
brand Toyota
model Corolla
```

**Difference:**
- `for...of` accesses values.
- `for...in` accesses property keys.

For arrays, prefer `for...of` when you need the actual values.

## 4. Break and Continue

### break
Immediately terminates the entire loop.

```javascript
for (let i = 1; i <= 5; i++) {
    if (i === 3) {
        break;
    }

    console.log(i);
}
```

Output: `1, 2`

### continue
Skips the current iteration and moves to the next one.

```javascript
for (let i = 1; i <= 5; i++) {
    if (i === 3) {
        continue;
    }

    console.log(i);
}
```

Output: `1, 2, 4, 5`

## 5. Exception Handling

Exception handling allows us to handle errors gracefully instead of letting unexpected errors interrupt normal program execution.

### try...catch

- `try`: Contains code that might produce an error.
- `catch`: Executes when an error occurs in the try block.

```javascript
try {
    console.log(username);
} catch (error) {
    console.log("An error occurred:", error.message);
}
```

If an error occurs, the remaining statements inside `try` are skipped and execution moves to `catch`.

### finally

The `finally` block executes whether an error occurs or not.

```javascript
try {
    console.log("Try block");
} catch (error) {
    console.log(error.message);
} finally {
    console.log("Finally block");
}
```

Commonly used for cleanup operations.

### throw statement

The `throw` statement allows developers to manually generate an error.

```javascript
const age = 15;

if (age < 18) {
    throw new Error("You must be at least 18.");
}
```

We can combine `throw` with `try...catch`:

```javascript
try {
    if (age < 18) {
        throw new Error("You must be at least 18.");
    }

    console.log("Access granted");
} catch (error) {
    console.log(error.message);
}
```

### Error Objects

JavaScript provides built-in error types.

| Error | Meaning |
|---|---|
| Error | General error |
| TypeError | Invalid operation on a value of a particular type |
| ReferenceError | Accessing an unavailable or undeclared variable |
| SyntaxError | Invalid JavaScript syntax |
| RangeError | Value outside an allowed range |

Useful error properties:

- `error.name`: Error type.
- `error.message`: Error description.
- `error.stack`: Stack trace showing where the error occurred.

## 6. Practical Exercises Covered

### Exercise 1: FizzBuzz

Used:
- `for` loop
- `if...else if...else`
- Modulus operator (`%`)
- `&&` logical operator
- Input validation with `throw` and `try...catch`

Logic:
1. Check divisibility by both 3 and 5 first.
2. Otherwise check divisibility by 3.
3. Otherwise check divisibility by 5.
4. Otherwise print the number.

### Exercise 2: Find Duplicate Numbers

Used:
- `for...of`
- `includes()`
- `push()`
- `if...else`

Created two arrays:
- `seen`: Tracks numbers already encountered.
- `duplicates`: Stores repeated numbers without repeating them in the result.

### Exercise 3: Count Vowels

Used:
- `for...of`
- `includes()`
- `toLowerCase()`
- Counter variable (`count++`)

Created an array of vowels and checked each character against it.

### Exercise 4: Reverse Word Order

Used:
- `split()`
- Traditional `for` loop
- `push()`
- `join()`

Converted a sentence into an array, traversed it backwards, stored the words in a new array, and joined them into a sentence.

---

## Day 4 Key Takeaways

- Conditional statements control program flow.
- Loops automate repetitive operations.
- `for...of` accesses iterable values, while `for...in` accesses object keys.
- `break` terminates a loop; `continue` skips an iteration.
- `try...catch` handles errors.
- `finally` executes regardless of whether an error occurs.
- `throw` allows us to create custom errors.
- Input validation helps prevent invalid data from being processed.