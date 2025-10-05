require('dotenv').config();
const mongoose = require('mongoose');

async function main() {
    const URI = process.env.MONGO_URI;

    try {
        await mongoose.connect(URI, {useNewUrlParser: true, useUnifiedTopology: true });
        console.log('Connected to MongoDB Atlas');
    } catch (e) {
        console.error(e);
        throw new Error('Unable to Connect to Database');
    };
};

module.exports = main;