import { Router } from "express";
import * as logsService from "./logs.service.js";

const router = Router();

router.post("/capped", logsService.createCappedCollection);
router.post("/insertLog", logsService.createLog);
router.get("/joinLogsBooks", logsService.joinLogsCollectionWithBooks);


export default router;
