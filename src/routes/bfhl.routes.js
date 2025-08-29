import { Router } from "express";
import { processData } from "../controllers/bfhl.controller.js";

const router = Router();

router.route("/bfhl").post(processData);

export default router;
