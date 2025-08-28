<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Product List Filter</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      padding: 20px;
    }
    select {
      padding: 6px;
      font-size: 16px;
      margin-bottom: 20px;
    }
    ul {
      list-style: none;
      padding-left: 0;
    }
    li {
      padding: 8px 12px;
      border: 1px solid #ddd;
      margin-bottom: 8px;
      border-radius: 4px;
    }
  </style>
</head>
<body>

  <h1>Product List</h1>

  <label for="categoryFilter">Filter by category:</label>
  <select id="categoryFilter">
    <option value="all">All</option>
    <option value="electronics">Electronics</option>
    <option value="clothing">Clothing</option>
    <option value="books">Books</option>
  </select>

  <ul id="productList">
    <!-- Products will be dynamically inserted here -->
  </ul>

  <script>
    // Sample product data
    const products = [
      { name: "Laptop", category: "electronics" },
      { name: "Smartphone", category: "electronics" },
      { name: "T-Shirt", category: "clothing" },
      { name: "Jeans", category: "clothing" },
      { name: "JavaScript Book", category: "books" },
      { name: "Novel", category: "books" }
    ];

    const productList = document.getElementById('productList');
    const categoryFilter = document.getElementById('categoryFilter');

    // Function to render products based on category filter
    function renderProducts(filter) {
      // Clear existing products
      productList.innerHTML = '';

      // Filter products based on category, or show all if 'all'
      const filteredProducts = filter === 'all' 
        ? products 
        : products.filter(p => p.category === filter);

      // If no products found, show a message
      if (filteredProducts.length === 0) {
        productList.innerHTML = '<li>No products found.</li>';
        return;
      }

      // Create list items for filtered products
      filteredProducts.forEach(product => {
        const li = document.createElement('li');
        li.textContent = product.name;
        productList.appendChild(li);
      });
    }

    // Listen for dropdown changes
    categoryFilter.addEventListener('change', (e) => {
      renderProducts(e.target.value);
    });

    // Initial render showing all products
    renderProducts('all');
  </script>

</body>
</html>
