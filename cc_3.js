// Coding Challenge 3a

// Define customers

let customers = [
    {
        name:"Bob Swag",
        email:"bobswag@usf.edu",
        purchases: ["White Monster", "Dirt Bike", "Red Bull"]
    },
    {
        name:"Timmy Turner",
        email:"tturner@usf.edu",
        purchases:["Pink  Shirt", "Blue Pants", "Pink Hat"]
    },
    {
        name:"SpongeBob",
        email:"sbob@usf.edu",
        purchases:["spatula", "Pineapple", "Drivers License"]
    }
]

// Add new customer

customers.push(
    {
        name:"Walter White",
        email:"wwhite@usf.edu",
        purchases:["Burner Phone", "Black Hat", "Gloves"]
    }
)

// Remove the first customer

customers.shift();

// Update the email of one existing customer

customers[0].email = "timmy.turner@usf.edu";

// Add a new purchase to a customer

customers[1].purchases.push("Boat");

// Display Customer Information

customers.forEach(customer => console.log(`Name: ${customer.name} | Email: ${customer.email} | Number of Purchases: ${customer.purchases.length}`));