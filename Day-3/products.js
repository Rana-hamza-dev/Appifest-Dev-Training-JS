// products 
const products = [
    { id: 1, name: "Laptop", category: "Electronics", price: 1200, stock: 5 },
    { id: 2, name: "Mouse", category: "Electronics", price: 25, stock: 30 },
    { id: 3, name: "Keyboard", category: "Electronics", price: 45, stock: 20 },
    { id: 4, name: "Monitor", category: "Electronics", price: 300, stock: 8 },
    { id: 5, name: "Headphones", category: "Electronics", price: 80, stock: 15 },

    { id: 6, name: "T-Shirt", category: "Clothing", price: 20, stock: 50 },
    { id: 7, name: "Jeans", category: "Clothing", price: 40, stock: 25 },
    { id: 8, name: "Jacket", category: "Clothing", price: 90, stock: 10 },
    { id: 9, name: "Sneakers", category: "Clothing", price: 65, stock: 18 },
    { id: 10, name: "Cap", category: "Clothing", price: 15, stock: 40 },

    { id: 11, name: "Notebook", category: "Stationery", price: 5, stock: 100 },
    { id: 12, name: "Pen", category: "Stationery", price: 2, stock: 200 },
    { id: 13, name: "Backpack", category: "Stationery", price: 35, stock: 12 },
    { id: 14, name: "Marker", category: "Stationery", price: 3, stock: 75 },
    { id: 15, name: "Calculator", category: "Stationery", price: 25, stock: 20 }
];

// Question 1: Total value stock value of all products **using foreach() to calculate all elements in the array**
let totalvalue = 0;
products.forEach(product => {
    totalvalue += product.price * product.stock;
});
console.log(totalvalue);

// Question 2: Find the cheapest product in the array
let cheapestProduct = products[0];
products.forEach(product => {
    if (product.price < cheapestProduct.price) {
        cheapestProduct = product;
    }
});
console.log(cheapestProduct);

// Question 3:find the products per category
const electronicsProducts = products.filter(product => product.category === "Electronics");
console.log("Electronics Products:", electronicsProducts);

// Question:4 finding all products with stock below 20, again using filter()
const lowStockProducts = products.filter(product => product.stock < 20);
console.log("Products with stock below 20:", lowStockProducts);

// Question:5 Create a new array containing only the name and price of each product 
const summaryProducts = products.map(product => ({ name: product.name, price: product.price }));
console.log("Summary Products:", summaryProducts);

//Question:6 Find the product whose ID is 12
const requiredproduct = products.find(product =>(product.id ===12));
console.log("Product with ID 12:", requiredproduct);

// For converting the results to JSON format we will first need to create a new array of objects containing only the name and price of each product, and then use JSON.stringify() to convert it to JSON format of all the results we got
const inventoryresults = {totalvalue, cheapestProduct, electronicsProducts, lowStockProducts, summaryProducts, requiredproduct};
const jsonResults = JSON.stringify(inventoryresults, null, 2);
console.log("JSON Results:", jsonResults);

// converting Json results to object
const objectResults = JSON.parse(jsonResults);
console.log("Object Results:", objectResults);