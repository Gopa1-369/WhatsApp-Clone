

import express from "express"
import authMiddleware from "../middleware/authMiddleware.js"
import cloudinaryConfig from "../config/cloudinaryConfig.js"
import { sendMessage,  getConversation, getMessage, markAdRead,deleteMessage} from "../controllers/chatController.js"



const router = express.Router()

router.post("/send-message",authMiddleware,cloudinaryConfig.multerMiddleware,sendMessage)
router.get("/conversations",authMiddleware,getConversation)
router.get("/conversations/:conversationId/messages",authMiddleware,getMessage)
router.put('/messages/read',authMiddleware,markAdRead)
router.delete('/messages/:messageId',authMiddleware,deleteMessage)


export default router
   



  



