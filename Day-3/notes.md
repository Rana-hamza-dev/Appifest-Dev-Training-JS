# Day 3 – JavaScript Arrays, JSON, Collections and Operators

## 1. Arrays

An array is a special type of object used to store multiple values in a single variable.

- Arrays are zero-indexed (first element is at index `0`).
- Arrays can contain different data types.
- Arrays are mutable, meaning their contents can be changed.
- The `length` property returns the number of elements.

### Common Array Methods

| Method | Description |
|---|---|
| `push()` | Adds an element to the end. |
| `pop()` | Removes the last element. |
| `unshift()` | Adds an element to the beginning. |
| `shift()` | Removes the first element. |
| `includes()` | Checks whether an element exists. Returns true or false. |
| `indexOf()` | Returns the index of an element, or -1 if not found. |
| `at()` | Accesses an element using its index, including negative indexes. |
| `slice()` | Returns a portion of an array without modifying the original. |
| `splice()` | Adds, removes or replaces elements in the original array. |
| `forEach()` | Executes a callback function for each element. Returns undefined. |
| `map()` | Creates a new array by transforming each element. |
| `filter()` | Creates a new array containing elements that satisfy a condition. |
| `find()` | Returns the first element that satisfies a condition, or undefined. |

### Important Differences

**slice() vs splice()**
- `slice()` does not modify the original array.
- `splice()` modifies the original array.

**map() vs forEach()**
- `map()` returns a new array.
- `forEach()` executes a function for each element and returns undefined.

**filter() vs find()**
- `filter()` returns all matching elements in a new array.
- `find()` returns only the first matching element.

---

## 2. JSON (JavaScript Object Notation)

JSON is a lightweight data-interchange format used to exchange data between applications, such as frontend and backend systems.

### JSON Rules
- Property names must use double quotes.
- String values must use double quotes.
- Supports strings, numbers, booleans, null, arrays and objects.
- Does not support functions or undefined values.

### JSON Methods

**JSON.stringify()**

Converts a JavaScript value into a JSON string.

```javascript
const student = {
    name: "Alex",
    age: 23
};

const jsonData = JSON.stringify(student);
console.log(jsonData);
```

**JSON.parse()**

Converts a valid JSON string back into a JavaScript value.

```javascript
const parsedData = JSON.parse(jsonData);
console.log(parsedData);
```

---

## 3. Keyed Collections

### Map

A Map stores data in key-value pairs.

Unlike ordinary objects, Map keys can be of any data type.

Common methods and properties:

- `set()` – Adds or updates a key-value pair.
- `get()` – Retrieves a value using its key.
- `has()` – Checks whether a key exists.
- `delete()` – Removes a key-value pair.
- `clear()` – Removes all entries.
- `size` – Returns the number of entries.

### Set

A Set stores unique values. Duplicate values are automatically ignored.

Common methods and properties:

- `add()` – Adds a value.
- `has()` – Checks whether a value exists.
- `delete()` – Removes a value.
- `clear()` – Removes all values.
- `size` – Returns the number of values.

Example:

```javascript
const numbers = new Set([1, 2, 2, 3, 3]);
console.log(numbers); // Set {1, 2, 3}
```

### WeakMap and WeakSet

**WeakMap**
- Stores key-value pairs.
- Keys must be objects or eligible non-registered symbols.
- Holds keys weakly.
- Cannot be iterated.
- Does not have a size property.

**WeakSet**
- Stores unique objects.
- Holds objects weakly.
- Cannot be iterated.
- Does not have a size property.

### Typed Arrays

Typed arrays store numeric data in specific formats and are useful for working with binary data.

Examples:
- `Int8Array`
- `Uint8Array`
- `Int16Array`
- `Float32Array`
- `Float64Array`

---

## 4. JavaScript Operators

### Assignment Operators

Used to assign values to variables.

| Operator | Example |
|---|---|
| `=` | `x = 5` |
| `+=` | `x += 5` |
| `-=` | `x -= 5` |
| `*=` | `x *= 5` |
| `/=` | `x /= 5` |
| `%=` | `x %= 5` |
| `**=` | `x **= 2` |

### Arithmetic Operators

Used to perform mathematical calculations.

| Operator | Purpose |
|---|---|
| `+` | Addition |
| `-` | Subtraction |
| `*` | Multiplication |
| `/` | Division |
| `%` | Remainder |
| `**` | Exponentiation |
| `++` | Increment by 1 |
| `--` | Decrement by 1 |

**Prefix vs Postfix**

- `++x` increments first, then returns the updated value.
- `x++` returns the current value first, then increments.

### Comparison Operators

Used to compare two values.

| Operator | Purpose |
|---|---|
| `==` | Loose equality (allows type coercion) |
| `===` | Strict equality (checks type and value) |
| `!=` | Loose inequality |
| `!==` | Strict inequality |
| `>` | Greater than |
| `<` | Less than |
| `>=` | Greater than or equal to |
| `<=` | Less than or equal to |

### Logical Operators

Used to combine or reverse conditions.

- `&&` – Logical AND: both conditions must be truthy.
- `||` – Logical OR: at least one condition must be truthy.
- `!` – Logical NOT: reverses the truthiness of a value.

**Short-circuit evaluation:** Logical operators can return one of their operands rather than necessarily returning true or false.

### String Operators

The `+` operator concatenates (joins) strings.

```javascript
const firstName = "Alex";
const lastName = "Smith";

console.log(firstName + " " + lastName);
```

The `+=` operator can also append to an existing string.

### Conditional (Ternary) Operator

A shorter alternative to a simple if-else statement.

Syntax:

```javascript
condition ? valueIfTrue : valueIfFalse;
```

Example:

```javascript
const age = 20;
const result = age >= 18 ? "Adult" : "Minor";
```

### Unary Operators

Unary operators work with a single operand.

Common examples:

- `typeof` – Returns the type of a value.
- `!` – Reverses truthiness.
- `++` – Increments a value.
- `--` – Decrements a value.
- `+` – Converts a value to a number where possible.
- `-` – Negates a numeric value.
- `delete` – Removes an object property.
- `void` – Evaluates an expression and returns undefined.

### Comma Operator

Evaluates multiple expressions from left to right and returns the result of the last expression.

```javascript
const result = (2 + 3, 4 + 5);
console.log(result); // 9
```

### Bitwise Operators (Overview)

Bitwise operators work on the binary representation of numbers.

- `&` – AND
- `|` – OR
- `^` – XOR
- `~` – NOT
- `<<` – Left shift
- `>>` – Sign-propagating right shift
- `>>>` – Zero-fill right shift

### BigInt (Overview)

BigInt is used to represent integers larger than the safe integer range of the Number type.

```javascript
const bigNumber = 12345678901234567890n;
```

Important points:
- BigInt values use the `n` suffix.
- BigInt supports arithmetic operations.
- BigInt and Number cannot be mixed directly in arithmetic.
- BigInt division truncates the decimal portion.
- Unary plus (`+`) is not supported with BigInt.

---

## 5. Day 3 Practical Work

Completed six questions using an array of 15 product objects:

1. Calculated total inventory value using `forEach()`.
2. Found the cheapest product using `forEach()` and a condition.
3. Retrieved Electronics products using `filter()`.
4. Retrieved products with stock below 20 using `filter()`.
5. Created a summary array containing product names and prices using `map()`.
6. Found a product by ID using `find()`.

### JSON Conversion

Converted the results object into a JSON string:

```javascript
const jsonResults = JSON.stringify(inventoryResults, null, 2);
```

Converted the JSON string back into a JavaScript object:

```javascript
const parsedResults = JSON.parse(jsonResults);
```

Verified the parsed object by accessing its properties.

**Day 3 practical assignment completed.**