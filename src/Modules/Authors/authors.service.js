import authorsModel from "../../DB/Models/authors.model.js";

export const createAuthor = async (req, res) => {
    try {
        const body = req.body;

        const isExist = await authorsModel.findOne({name: body.name});
        if (isExist)
            return res.status(409).json({message: "User already exists!!!"});

        const author = await authorsModel.insertOne(body);
        
        return res.status(201).json({message: "done", author})

    } catch (error) {
        return res.status(500).json({message: "Internal server error!!!", error: error.message});
    }
}