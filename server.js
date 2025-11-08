const express = require('express');
const cors = require('cors')
const userRoutes = require('./src/routes/userRoutes');
const orderRoutes = require('./src/routes/orderRoutes');
const productRoutes = require('./src/routes/productRoutes');
const connectDB = require('./src/config/database');
const path = require('path');
const app = express();

// CORS configuration
app.use(cors({
  origin: '*' // ou especifique: 'http://localhost:8081'
}))


// liberar pasta uploads como pública
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')))

// Middleware
app.use(express.json());

// Routes
app.use('/api/users', userRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/products', productRoutes);

// Connect to MongoDB
connectDB();

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});