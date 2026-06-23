import { MongoClient } from "mongodb";

// bring in our environment variable
const connectionStr = process.env.MONGO_URI;

// create the MongoDB client
const client = new MongoClient(connectionStr);

let connection;

try {
  connection = await client.connect();
  console.log("MongoDB Connected");
} catch (err) {
  console.error(err);
}

// creates our database instance
const db = connection.db("sample_airbnb");

export default db;