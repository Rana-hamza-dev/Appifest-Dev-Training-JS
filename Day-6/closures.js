// outer function
function createcounter() {
    let count = 0;
    // inner function
function increment() {
    //increments the count value and prints it 
count++;
console.log(count);
}
// returning the inner function
return increment;
};
// creating a counter
const counter = createcounter();
// calling the counter function multiple times
counter();
counter();
counter();

// bank account closure
// outer function
function createbankAccount(initialBalance) {
    //initial balance variable
    let balance = initialBalance;
    // inner function for depositing money
    function deposit(amount) {
        //increments the balance value by the amount deposited
        balance += amount;
    }
    // inner function for withdrawing money
    function withdraw(amount) {
        //checks if the amount to withdraw is greater than the balance and prints a message if it is
        if (amount > balance) {
    console.log("Insufficient balance");
}
else {
    //decrements the balance value by the amount withdrawn
    balance -= amount;
}
}
// inner function for getting the current balance
    function getBalance() {
        //returns the current balance value
        return balance;
    }
    // returning an object with the inner functions as properties
    return {
    deposit: deposit,
    withdraw: withdraw,
    getBalance: getBalance
};
}
// account object is created by calling the createBankAccount function with an initial balance of 1000
const account = createbankAccount(1000);

console.log("Initial balance:", account.getBalance());
// depositing 500 to the account
account.deposit(500);
console.log("After deposit:", account.getBalance());
// withdrawing 200 from the account
account.withdraw(200);
console.log("After withdrawal:", account.getBalance());
// withdrawing 2000 from the account, which is greater than the current balance
account.withdraw(2000);
console.log("Final balance:", account.getBalance());
// trying to access the balance variable directly, which is not possible due to closure
console.log(account.balance);