import { db } from "../../DB/connection.js";
import logsModel from "../../DB/Models/logs.model.js";

export const createCappedCollection = async (req, res) => {
  try {
    await db.createCollection("logs", {
      capped: true,
      size: 1 * 1024 * 1024,
    });

    return res.status(201).json({ message: "done", ok: 1 });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};

export const createLog = async (req, res) => {
  try {
    const body = req.body;
    const log = await logsModel.insertOne(body);

    return res
      .status(201)
      .json({ message: "Log has been inserted successfully", log });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};

export const joinLogsCollectionWithBooks = async (req, res) => {
  try {
    // logs left join books
    const data = await logsModel
      .aggregate([
        {
          $lookup: {
            from: "books",
            localField: "bookId",
            foreignField: "_id",
            as: "book_details"
          },
        },
        {
          $project: {
            _id: 0, 
            action: 1,
            'book_details.title': 1,
            "book_details.author": 1,
            "book_details.year": 1
          }
        }
      ])
      .toArray();

    return res.status(200).json({ message: "Retrieved successfully", data });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};
