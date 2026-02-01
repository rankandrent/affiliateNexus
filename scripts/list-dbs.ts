import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.join(__dirname, '../.env') });

const MONGODB_URI = process.env.MONGODB_URI;

async function listDatabases() {
    if (!MONGODB_URI) {
        console.error("✕ MONGODB_URI is not defined in .env");
        process.exit(1);
    }

    // Remove the database name from URI to connect to the cluster level for listing
    const clusterUri = MONGODB_URI.split('.net/')[0] + '.net/?retryWrites=true&w=majority';

    try {
        await mongoose.connect(clusterUri);
        const admin = mongoose.connection.useDb('admin').db;
        const result = await admin!.admin().listDatabases();

        console.log("Existing Databases in Cluster:");
        result.databases.forEach((db: any) => {
            console.log(`- ${db.name}`);
        });

        await mongoose.connection.close();
        process.exit(0);
    } catch (err) {
        console.error("✕ Failed to list databases:", err);
        process.exit(1);
    }
}

listDatabases();
