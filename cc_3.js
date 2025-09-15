// Coding Challenge 3a

// Define customers

let customers = [
    {
        name:"Bob Swag",
        email:"bswag@usf.edu",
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
        purchases:["Spatula", "Pineapple", "Drivers License"]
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

customers.forEach(customer => console.log(`Name: ${customer.name} \nEmail: ${customer.email} \nNumber of Purchases: ${customer.purchases.length}`));