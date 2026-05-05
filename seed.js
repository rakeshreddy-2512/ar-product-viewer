require('dotenv').config();
const mysql = require('mysql2/promise');

async function seed() {
    try {
        // First connect without database to create it if it doesn't exist
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            port: process.env.DB_PORT,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
        });

        const dbName = process.env.DB_NAME || 'ar_products';
        await connection.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\``);
        console.log(`Database '${dbName}' created or already exists.`);
        
        await connection.query(`USE \`${dbName}\``);

        // Create the products table
        await connection.query(`
            CREATE TABLE IF NOT EXISTS products (
                id INT AUTO_INCREMENT PRIMARY KEY,
                marker_value INT NOT NULL UNIQUE,
                name VARCHAR(255) NOT NULL,
                price DECIMAL(10, 2) NOT NULL,
                rating DECIMAL(3, 1) NOT NULL,
                reviews INT NOT NULL,
                description TEXT,
                color VARCHAR(7)
            )
        `);
        console.log('Table `products` created or already exists.');

        // Clear existing data to prevent duplicates on re-run
        await connection.query(`TRUNCATE TABLE products`);

        const products = [
            [0, 'ProGamer X500 Chair', 24899.00, 4.5, 128, 'Experience ultimate comfort with our premium lumbar support system and 4D adjustable armrests. Engineered for long gaming or working sessions.', '#FF2A5F'],
            [1, 'Titanium Smart Watch V2', 16559.00, 4.8, 342, 'Track your fitness and stay connected with the sleek titanium build, 14-day battery life, and vibrant AMOLED display.', '#4A90E2'],
            [2, 'Noise-Canceling Headphones', 12367.00, 4.6, 215, 'Immersive sound with industry-leading active noise cancellation. Enjoy up to 30 hours of continuous playback.', '#2ecc71'],
            [3, 'Mechanical Keyboard K1', 9960.00, 4.7, 89, 'Tactile feedback with customizable RGB lighting. Perfect for typists and gamers alike.', '#f1c40f'],
            [4, 'Ultra HD 4K Monitor', 29050.00, 4.9, 410, 'Crystal clear visuals with precise color accuracy. Ideal for creative professionals and high-end gaming.', '#9b59b6'],
            [5, 'Wireless Gaming Mouse', 6639.00, 4.4, 320, 'Zero-latency wireless technology with a 16,000 DPI sensor for precision aiming and rapid movements.', '#e67e22'],
            [6, 'Smart Home Hub', 9130.00, 4.2, 150, 'Control all your smart home devices from one central location with voice command capabilities.', '#1abc9c'],
            [7, 'Portable Power Bank', 4149.00, 4.5, 530, 'High-capacity 20,000mAh battery to keep your devices charged on the go. Supports fast charging.', '#34495e'],
            [8, 'Action Camera Pro', 20667.00, 4.7, 210, 'Capture your adventures in stunning 4K resolution. Waterproof and rugged design for extreme conditions.', '#e74c3c'],
            [9, 'Ergonomic Standing Desk', 41417.00, 4.8, 85, 'Easily switch between sitting and standing with dual motors and programmable height presets.', '#3498db']
        ];

        const insertQuery = `
            INSERT INTO products (marker_value, name, price, rating, reviews, description, color)
            VALUES ?
        `;

        await connection.query(insertQuery, [products]);
        console.log(`Inserted ${products.length} products successfully.`);

        await connection.end();
    } catch (error) {
        console.error('Error seeding database:', error);
    }
}

seed();
