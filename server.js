require('dotenv').config();
const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.static(path.join(__dirname, '')));

// Database connection pool
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || 'ar_products',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Endpoint to get all products
app.get('/api/products', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM products');
        
        // Convert to dictionary format mapped by marker_value for frontend convenience
        const productsMap = {};
        rows.forEach(product => {
            productsMap[product.marker_value] = {
                name: product.name,
                price: `₹${product.price}`,
                rating: product.rating,
                reviews: product.reviews,
                description: product.description,
                color: product.color
            };
        });
        
        res.json(productsMap);
    } catch (error) {
        console.error('Database query error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
