import {MongoClient} from "mongodb";
import dotenv from "dotenv";

dotenv.config({path: "./src/Config/dev.env"});

const client = new MongoClient(process.env.DB_URI);

export const db = client.db("bookStore");

export const connection = async () => {
    try {
        await client.connect();
        console.log("DB connected successfully");
    } catch (error) {
        console.log(`Failed to connect DB`, error);
    }
}