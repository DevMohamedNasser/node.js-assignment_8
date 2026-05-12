import { authorsRouter, booksRouter, logsRouter } from "./Modules/index.js";


const bootstrap = (app, express) => {
  app.use(express.json());
  app.use("/api/v1/books", booksRouter);
  app.use("/api/v1/authors", authorsRouter);
  app.use("/api/v1/logs", logsRouter);

  app.all("/*dummy", (req, res) => {
    return res.status(404).json({ message: "Not found handler!!!" });
  });
};

export default bootstrap;
