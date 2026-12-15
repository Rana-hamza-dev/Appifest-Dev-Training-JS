# Day 1 – JavaScript Fundamentals

## 1. Introduction to JavaScript
- JavaScript is a high-level programming language used to make websites interactive and dynamic.
- It can run in browsers and outside browsers using Node.js.
- Created by Brendan Eich in 1995.
- JavaScript is standardized through ECMAScript.
- ECMA is an organization which creates rules for the programming languages to follow so compatibility issue between various browsers is      reduced.

### JavaScript Versions
- **ES5 (2009):** Introduced features such as strict mode.
- **ES6 / ES2015:** Major update that introduced `let`, `const`, arrow functions, template literals, classes, and modules.
- **ES6+:** Refers to ES6 and newer JavaScript features.

### ECMAScript
- **ECMA International:** Organization responsible for maintaining the ECMAScript standard.
- **ECMAScript:** The official specification that JavaScript implementations follow.

## 2. Running JavaScript
- **Browser Console:** Run JavaScript directly in a browser using Developer Tools(f12 or inspect).
- **Node.js:** JavaScript runtime that allows JavaScript to execute outside the browser.
- Run a JavaScript file using the terminal:

```bash
node filename.js
```

## 3. Variables: var, let, const

Variables store data in JavaScript.

| Keyword | Reassignment | Redeclaration in same scope | Scope |
|---|---|---|---|
| `var` | Yes | Yes | Function |
| `let` | Yes | No | Block |
| `const` | No | No | Block |

Important points:
- `var` is function-scoped and can be redeclared.
- `let` is block-scoped and allows reassignment.
- `const` is block-scoped and must be initialized when declared.
- A `const` object or array can have its contents modified, but its variable binding cannot be reassigned.
- Prefer `const` by default and use `let` when reassignment is required.

## 4. Hoisting
- Hoisting is JavaScript's behaviour of processing declarations before executing code.
- `var` is hoisted and initialized with `undefined`.
- `let` and `const` are hoisted but cannot be accessed before their declaration.
- Accessing `let` or `const` before declaration results in a `ReferenceError`.
- This inaccessible period is called the **Temporal Dead Zone (TDZ)**.
- Function declarations can be called before their definition.
- Function expressions and arrow functions assigned to `let` or `const` cannot be called before their declaration.
- Hoisting does not physically move code to the top.

## 5. Variable Naming Rules
- Variable names cannot start with a number.
- Names can contain letters, numbers, underscores (`_`) and dollar signs (`$`).
- Spaces and hyphens are not allowed.
- Reserved keywords such as `let`, `const`, and `return` cannot be used as variable names.
- Variable names are case-sensitive (`age` and `Age` are different).
- Use meaningful names and follow camelCase conventions.

Examples:
```javascript
let firstName = "Alex"; // Valid
let userAge = 23;       // Valid
let 2name = "Alex";     // Invalid
```

## 6. Scope in JavaScript
Scope determines where a variable can be accessed.

### Global Scope
- Variables declared outside functions and blocks are globally accessible within their applicable scope.

### Function Scope
- Variables declared inside a function can only be accessed inside that function and its nested scopes.
- `var` is function-scoped.

### Block Scope
- A block is code enclosed in `{ }`, such as an `if` statement or loop.
- `let` and `const` are block-scoped.
- `var` is not block-scoped, so it can be accessed outside an `if` block if it is within the same function or global scope.

### Scope Summary
- `var` → Function scope.
- `let` → Block scope.
- `const` → Block scope.