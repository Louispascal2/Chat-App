import express from "express"
import { protectRoute } from "../middleware/auth_middleware.js";
import { getMessages, getUsersForSideBar, sendMessages } from "../controllers/message_controller.js";

const router = express.Router();

router.get("/users", protectRoute, getUsersForSideBar)

router.get("/:id", protectRoute, getMessages)

router.post("/send/:id", protectRoute, sendMessages)

export default router;