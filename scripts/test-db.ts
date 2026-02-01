import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.join(__dirname, '../.env') });

const MONGODB_URI = process.env.MONGODB_URI;

async function testConnection() {
    if (!MONGODB_URI) {
        console.error("✕ MONGODB_URI is not defined in .env");
        process.exit(1);
    }

    console.log("Testing connection to:", MONGODB_URI.split('@')[1]); // Log host only for security

    try {
        await mongoose.connect(MONGODB_URI);
        console.log("✓ Connection Successful!");
        console.log("Database Name:", mongoose.connection.name);
        await mongoose.connection.close();
        process.exit(0);
    } catch (err) {
        console.error("✕ Connection Failed:", err);
        process.exit(1);
    }
}

testConnection();
