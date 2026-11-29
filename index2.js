// question 2

let courses = [
    "MERN Stack Development",
    "Web Development",
    "Database Management",
    "Cloud Computing"
];

console.log("Number of course", courses.length);
courses.push("Data Structures");
console.log("Updated courses", courses);
console.log("MERN Stack Development present",courses.includes("MERN Stack Development")); 

// question 3

let product = {
    name: "Wireless Mouse",
    price: 800,
    category: "Computer Accessories",
    stock: 25
};
console.log()
console.log("Product Name", product.name);
console.log("Price", product.price);
product.price = 750;
product.brand = "Logitech";
console.log("Updated Product", product);