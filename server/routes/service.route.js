import express from "express";
import { createService, getAllServices, approveService, rejectService,getApprovedServices ,getRejectedServices,
     getServiceProviderById, updateServiceProvider} from "../controllers/service.controller.js";
import { upload } from "../middleware/uploadMiddleware.js"; // ✅ Use named import

const router = express.Router();

router.post("/create-service", upload.single("serviceImage"), createService);

router.get("/", getAllServices);

router.put("/approve/:serviceId", approveService);


router.put("/reject/:serviceId", rejectService);

router.get("/approved", getApprovedServices);

router.get("/rejected", getRejectedServices);

router.get("/:id", getServiceProviderById);

router.put ("/:id", updateServiceProvider);

export default router;
