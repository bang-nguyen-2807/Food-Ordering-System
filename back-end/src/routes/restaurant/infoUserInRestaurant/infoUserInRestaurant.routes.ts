import { Router } from "express";
import { InfoUserInRestaurantController } from "../../../controller/restaurant/infoUserInRestaurant/infoUserInRestaurant.controller";

const router = Router()
const infoUserInRestaurantService = new InfoUserInRestaurantController();
router.get("/getInfoUser" , infoUserInRestaurantService.getInfoUser); // restaurant/infoRestaurant/getInfoUser?UserId=
router.put("/updateInfoUser" , infoUserInRestaurantService.updateInfoUser); // restaurant/infoRestaurant/updateInfoUser
router.put("/changePassword" , infoUserInRestaurantService.changePassword); // restaurant/infoRestaurant/changePassword
router.get("/getListBank" , infoUserInRestaurantService.getListBank); // restaurant/infoRestaurant/getListBank
router.get("/getInfoAccountBank" , infoUserInRestaurantService.getInfoAccountBank); // restaurant/infoRestaurant/getInfoAccountBank?UserId=
router.post("/addAccountBank" , infoUserInRestaurantService.addAccountBank); // restaurant/infoRestaurant/addAccountBank?UserId
router.delete("/deleteAccountBank" , infoUserInRestaurantService.deleteAccountBank); // restaurant/infoRestaurant/deleteAccountBank?UserId
router.put("/updateAccountBank" , infoUserInRestaurantService.updateAccountBank); // restaurant/infoRestaurant/updateAccountBank?UserId
export default router;