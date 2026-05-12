import { Router } from "express";
import * as booksService from "./books.service.js";

const router = Router();

router.post("/collection", booksService.createCollection);
router.post("/index", booksService.mkTitleIndex);
router.post("/insertABook", booksService.insertABook);
router.post("/insertBooks", booksService.insertBooks);
router.patch("/update", booksService.updateBook);
router.get("/byTitle", booksService.getBook);
router.get("/byRangeYears", booksService.getBooksByRangeYears);
router.get("/byGenre", booksService.getBooksByGenre);
router.get("/skip-limit", booksService.skipLimit);
router.get("/year-int", booksService.yearInteger);
router.get("/exclude-genres", booksService.excludeGenres);
router.delete("/booksBeforeYear", booksService.deleteBooksBeforeYear);
router.get('/findAfterYearSort', booksService.filterAndSort);
router.get("/findAfterYearProjection", booksService.findAfterYearProjection);
router.get("/breakGenres", booksService.breakGenres);

export default router;
