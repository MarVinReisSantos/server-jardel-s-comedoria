// src/config/config.js
const dotenv = require('dotenv');

dotenv.config();

const config = {
    PORT: process.env.PORT || 3000,
    MONGODB_URI: process.env.MONGO_URI_BD,
    MONGODB_NAME: process.env.DB_NAME,
    JWT_SECRET: process.env.JWT_SECRET,
};

module.exports = config;