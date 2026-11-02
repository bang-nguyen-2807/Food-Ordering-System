import { Router } from "express";
import { DesOrderItemsController } from "../../../controller/users/desOrderItems/desOrderItems.controller";
const router = Router();
const desOrderItemsController = new DesOrderItemsController();

router.post("/addProductReview" , desOrderItemsController.addProductReview);
router.get("/getListReview" , desOrderItemsController.getListReview); 
router.get("/getSumReview" , desOrderItemsController.getSumReview);
router.get("/getCountStarReview" , desOrderItemsController.getCountStarReview);
export default router;