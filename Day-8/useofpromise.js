// converting call back function to promise
function getUser() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve({ id: 1, name: "Alex" });
        }, 1000);
    });
}
function getOrders(userId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve({ userId: userId, orderId: 101 });
        }, 1000);
    });
}

function getPayment(orderId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve({ orderId: orderId, amount: 500 });
        }, 1000);
    });
}
// async and await
async function displayData() {
    try {
        const user = await getUser();
        console.log("User:", user);

        const order = await getOrders(user.id);
        console.log("Order:", order);

        const payment = await getPayment(order.orderId);
        console.log("Payment:", payment);

    } catch (error) {
        console.log("Error:", error);
    }
}

displayData();

getUser()
    .then(function(user) {
        console.log("User:", user);
        return getOrders(user.id);
    })
    .then(function(order) {
        console.log("Order:", order);
        return getPayment(order.orderId);
    })
    .then(function(payment) {
        console.log("Payment:", payment);
    })
    .catch(function(error) {
        console.log("Error:", error);
    });