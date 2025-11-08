const mongoose = require('mongoose');
const config = require('./config');


const connectDB = async () => {
    try {
        console.log('config.MONGODB_URI')
        console.log(config.MONGODB_URI)

        await mongoose.connect(config.MONGODB_URI, {
            dbName: config.MONGODB_NAME,
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('MongoDB connected successfully');
    } catch (error) {
        console.error('MongoDB connection failed:', error.message);
        process.exit(1);
    }
};

module.exports = connectDB;