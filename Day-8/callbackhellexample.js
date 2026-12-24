// function definitions
function getUser(callback) {
    setTimeout(() => {
        callback({ id: 1, name: "Alex" });
    }, 1000);
}

function getOrders(userId, callback) {
    setTimeout(() => {
        callback({ userId: userId, orderId: 101 });
    }, 1000);
}

function getPayment(orderId, callback) {
    setTimeout(() => {
        callback({ orderId: orderId, amount: 500 });
    }, 1000);
}





// callback function example
getUser(function(user) {
    console.log("User:", user);

    getOrders(user.id, function(order) {
        console.log("Order:", order);

        getPayment(order.orderId, function(payment) {
            console.log("Payment:", payment);
        });
    });
});