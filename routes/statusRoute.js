import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import cloudinaryConfig from "../config/cloudinaryConfig.js";
import {
  createStatus,
  getStatuses,
  viewStatus,
  deleteStatus,
} from "../controllers/statusController.js";

const router = express.Router();

router.post(
  "/",
  authMiddleware,
  cloudinaryConfig.multerMiddleware,
  createStatus
);
router.get("/", authMiddleware, getStatuses);
router.put("/:statusId/view", authMiddleware, viewStatus);
router.delete("/:statusId", authMiddleware, deleteStatus);

export default router;
