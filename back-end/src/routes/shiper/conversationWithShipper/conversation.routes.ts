import { Router } from "express";
import { ConversationController } from "../../../controller/shiper/conversationWithShipper/conversation.controller";

const router = Router();
const conversationController = new ConversationController();
router.post("/CreateConversation", conversationController.CreateConversation); // tạo cuộc trò chuyện
router.get("/getConversationMessenger" , conversationController.getConversationMessenger); // xem cuộc trò chuyện
router.post("/requestMessenger", conversationController.requestMessenger); // gửi tin nhắn
export default router;