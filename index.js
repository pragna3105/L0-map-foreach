function processProducts(products) {
  
  // Step 1: Use map() to extract only the product names
  const productNames = products.map(item => item.name);

  // Step 2: Use forEach() to log messages based on the price
  products.forEach(product => {
    if (product.price > 50) {
      console.log(`${product.name} is above $50`);
    } else {
      console.log(`${product.name} is below $50`);
    }
  });

  // Returning the names array (optional)
  return productNames;
}

// Example Input
const products = [
  { name: "Laptop", price: 1000 },
  { name: "Mouse", price: 20 }
];

// Function Call
processProducts(products);
