import { db } from "../../DB/connection.js";
import booksModel from "../../DB/Models/books.model.js";
import logsModel from '../../DB/Models/logs.model.js';

export const createCollection = async (req, res) => {
  try {
    await db.createCollection("books", {
      validator: {
        $jsonSchema: {
          bsonType: "object",
          required: ["title"],
          properties: {
            title: {
              bsonType: "string",
              description: "'title' must be a string and is required",
              minLength: 1,
            },
          },
        },
      },
    });

    return res.status(201).json({ ok: 1 });
  } catch (error) {
    console.log(error.message);
    return res.status(500).json({ message: "Internal server error!!!", ok: 0 });
  }
};

export const create = async (req, res) => {
  try {
    const body = req.body;

    const isExist = await booksModel.findOne({ title: body.title });
    if (isExist)
      return res.status(409).json({ message: "Book already exists!!!" });

    const book = await booksModel.insertOne(body);

    return res.status(201).json({ message: "Added successfully", book });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error!!!", error: error.message });
  }
};

export const mkTitleIndex = async (req, res) => {
  try {
    await booksModel.createIndex({ title: 1 });

    res.status(201).json({ message: "Index has been created successfully" });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error!!!", error: error.message });
  }
};

export const insertABook = async (req, res) => {
  try {
    const body = req.body;
    const book = await booksModel.insertOne(body);

    return res.status(201).json({ message: "Created successfully", book });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error!!!", error: error.message });
  }
};

export const insertBooks = async (req, res) => {
  try {
    const body = req.body;
    const books = await booksModel.insertMany(body);

    return res.status(201).json({ message: "Created successfully", books });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error!!!", error: error.message });
  }
};

export const updateBook = async (req, res) => {
  try {
    const body = req.body;

    const isExist = await booksModel.findOne({ title: body.title });
    if (!isExist) return res.status(404).json({ message: "Book not found!!!" });

    const book = await booksModel.updateOne(
      { title: body.title },
      { $set: { ...body } },
    );

    return res.status(200).json({ message: "Updated successfully", book });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error!!!", error: error.message });
  }
};

export const getBook = async (req, res) => {
  try {
    const query = req.query;

    const book = await booksModel.findOne(query);
    return res.status(200).json({ message: "Retrieved successfully", book });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error!!!", error: error.message });
  }
};

export const getBooksByRangeYears = async (req, res) => {
  try {
    const { from, to } = req.query;
    // const books = await booksModel.find({$and: [{year: {$gte: Number(from)}}, {year: {$lte: Number(to)}}]}).toArray();
    const books = await booksModel
      .find({ year: { $gte: Number(from), $lte: Number(to) } })
      .toArray();

    return res.status(200).json({ message: "Retrieved successfully", books });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error!!!", error: error.message });
  }
};

export const getBooksByGenre = async (req, res) => {
  try {
    const { genre } = req.query;
    const books = await booksModel.find({ genres: genre }).toArray();
    return res.status(200).json({ message: "Retrieved successfully", books });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error!!!", error: error.message });
  }
};

export const skipLimit = async (req, res) => {
  try {
    const books = await booksModel
      .find()
      .skip(2)
      .limit(3)
      .sort({ year: -1 })
      .toArray();

    return res.status(200).json({ message: "Retrieved successfully", books });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error!!!", error: error.message });
  }
};

export const yearInteger = async (req, res) => {
  try {
    const books = await booksModel.find({ year: { $type: "int" } }).toArray();

    return res.status(200).json({ message: "Retrieved successfully", books });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error!!!", error: error.message });
  }
};

export const excludeGenres = async (req, res) => {
  try {
    const books = await booksModel
      .find({ genres: { $nin: ["Science Fiction", "Horror"] } })
      .toArray();

    return res.status(200).json({ message: "Retrieved successfully", books });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error!!!", error: error.message });
  }
};

export const deleteBooksBeforeYear = async (req, res) => {
  try {
    const { year } = req.query;
    const status = await booksModel.deleteMany({ year: { $lt: Number(year) } });

    return res.status(200).json({ message: "Deleted successfully", status });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error!!!", error: error.message });
  }
};

export const filterAndSort = async (req, res) => {
  try {
    const { year } = req.query;
    const books = await booksModel
      .aggregate([
        { $match: { year: { $gt: Number(year) } } },
        { $sort: { year: -1 } },
      ])
      .toArray();

    return res.status(200).json({ message: "Retrieved successfully", books });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};

export const findAfterYearProjection = async (req, res) => {
  try {
    const { year } = req.query;

    const books = await booksModel
      .aggregate([
        { $match: { year: { $gt: Number(year) } } },
        { $project: { _id: 0, title: 1, author: 1, year: 1 } },
      ])
      .toArray();

    return res.status(200).json({ message: "Retrieved successfully", books });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};

export const breakGenres = async (req, res) => {
  try {
    const books = await booksModel
      .aggregate([
        { $unwind: "$genres" },
        { $project: { _id: 0, title: 1, genres: 1 } },
      ])
      .toArray();

    return res.status(200).json({ message: "Retrieved successfully", books });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};