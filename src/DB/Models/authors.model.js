import { db } from "../connection.js";

const authorsModel = db.collection("authors");

export default authorsModel;
