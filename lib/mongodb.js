import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

if (!uri) {
    throw new Error("Please add your MongoDB URI to the environment variables.");
}

const options = {};

/** @type {MongoClient} */
let client;
/** @type {Promise<MongoClient>} */
let clientPromise;

/** @type {{ _mongoClientPromise?: Promise<MongoClient> }} */
const globalWithMongo = globalThis;

if (process.env.NODE_ENV === "development") {
    if (!globalWithMongo._mongoClientPromise) {
        client = new MongoClient(uri, options);
        globalWithMongo._mongoClientPromise = client.connect();
    }
    clientPromise = globalWithMongo._mongoClientPromise;
} else {
    client = new MongoClient(uri, options);
    clientPromise = client.connect();
}

export default clientPromise;