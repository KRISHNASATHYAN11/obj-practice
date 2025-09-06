const books = [
  { isbn: 111, title: "JavaScript Basics", author: "John", price: 500 },
  { isbn: 112, title: "Learn React", author: "Sarah", price: 800 },
  { isbn: 113, title: "Node.js Guide", author: "Mike", price: 600 },
  { isbn: 114, title: "MongoDB Made Easy", author: "Emma", price: 400 },
];

// 1. Print all book titles
books.forEach((eachBook) => console.log(eachBook["title"]));
console.log("-----------------------");

// 2. Print details of books with price > 600
let priceMore600 = books.filter((eachBook) => eachBook["price"] > 600);
console.log(priceMore600);
console.log("---------------------");
// 3. Print the cheapest book
let cheapestbook = books.reduce((acc, curr) =>
  acc["price"] < curr["price"] ? acc : curr
);
console.log(cheapestbook);
console.log("------------------");

// 4. Print the costliest book title

let costlierBook = books.reduce((acc, curr) =>
  acc["price"] > curr["price"] ? acc : curr
);
console.log(costlierBook);
console.log("-------------------");

// 5. Sort books by price (descending)

let descendingPrice = books.sort((a, b) => b["price"] - a["price"]);
console.log(descendingPrice);
console.log("----------------------");
