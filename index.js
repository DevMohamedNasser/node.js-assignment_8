import express from "express";
import bootstrap from "./src/app.controller.js";
import dotenv from "dotenv";
import { connection } from "./src/DB/connection.js";

dotenv.config({path: "./src/Config/dev.env"});
const port = process.env.SERVER_PORT;
const serverUrl = process.env.SERVER_URL;
const app = express();

connection();
bootstrap(app, express);

app.listen(port, () => {
    console.log(`Server has been run on ${serverUrl}:${port}`);
});