import { db } from "../connection.js";

const logsModel = db.collection("logs");

export default logsModel;