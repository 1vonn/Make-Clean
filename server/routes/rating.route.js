import express from "express";
import {  rateService , getAllRatedServices, getRatingById} from "../controllers/rating.controller.js";
const router = express.Router();

router.post("/rate",  rateService);
router.get("/", getAllRatedServices);
router.get("/:id", getRatingById);

export default router;


