import { Router } from 'express';
import AdminDashboardRoutes from "../routes/admin/dashboard/Admin.Dashboard.routes"
import { authenticateToken, authorizeRoles } from '../middleware/auth.middleware';
import LoginRoutes from "../routes/authentication/login/login.routes";
import CreateAccount from "../routes/authentication/createAccount/createAccount.Routes"
import AdminUsersRoutes from "../routes/admin/UsersAndPartness/user.routes"
import AdminManagerOrderRoutes from "../routes/admin/managerOrder/managerOrder.routes"
import SaleCodeRoutes from "../routes/admin/saleCode/saleCode.routes"
import AdminAnalyticsRoutes from "../routes/admin/analytics/Admin.Analytics.routes"
import DashboardRoutes from "../routes/restaurant/dashboard/dashboard.routes"
import ManagerOrderRoutes from "../routes/restaurant/managerOrder/managerOrder.routes"
import ManagerMenuRoutes from "../routes/restaurant/managerMenu/managerMenu.routes"
import chatbotDashboardRoutes from "../routes/restaurant/AI_Chatbot/dashboard/chatbotDashboard.routes"
import chatbotManagerMenuRoutes from "../routes/restaurant/AI_Chatbot/managerMenu/chatbotManagerMenu.routes"
import shipperDashboardRoutes from "../routes/shiper/dashboard/dashboard.routes"
import OrderingRoutes from "../routes/shiper/ordering/ordering.routes"
import shipperNavbarRoutes from "../routes/shiper/navbar/navbar.routes"
import HomeRoutes from "../routes/users/home/home.routes"
import InfoRestaurantRoutes from "../routes/users/infoRestaurant/infoRestaurant.routes"
import cartUserRoutes from "../routes/users/cartUser/cartUser.routes"
import infoUserRoutes from "../routes/users/infoUser/infoUser.route"
import deliveriesRoutes from "../routes/users/deliveries/deliveries.route"
import aiChatBoxRoutes from "../routes/users/AI_Chatbot/AI_Chatbot.routes"
import desOrderItemsRoutes from "../routes/users/desOrderItems/desOrderItems.routes"
import infoUserInRestaurantService from "../routes/restaurant/infoUserInRestaurant/infoUserInRestaurant.routes"
import conversation from "../routes/users/conversationWithShipper/conversation.routes"
import shipperConversation from "../routes/shiper/conversationWithShipper/conversation.routes"
const rootRouter = Router();
// middleware bảo vệ admin 
//  ÁP DỤNG MIDDLEWARE BẢO VỆ CHO TOÀN BỘ NHÁNH /admin Ở ĐÂY:
rootRouter.use(
    "/admin",
    authenticateToken,        //  Bắt buộc phải có Token hợp lệ
    authorizeRoles("ADMIN")   //  Bắt buộc Role phải là 'admin'
);
// ÁP DỤNG MIDDLEWARE BẢO VỆ CHO NHÁNH NHÀ HÀNG
rootRouter.use(
  "/restaurant",
  authenticateToken,
  authorizeRoles("MERCHANT", "ADMIN")
)
// ÁP DỤNG MIDDLEWARE BẢO VỆ CHO NHÁNH TÀI XẾ
rootRouter.use(
  "/shipper",
  authenticateToken,
  authorizeRoles("SHIPPER", "ADMIN")
)
// ÁP DỤNG MIDDLEWARE BẢO VỆ CHO NHÁNH NGƯỜI DÙNG
rootRouter.use(
  "/user",
  authenticateToken,
  authorizeRoles("CUSTOMER", "ADMIN")
)
// login
rootRouter.use("/authentication" , LoginRoutes); // /api/authentication/login
rootRouter.use("/authentication" , CreateAccount); // /api/authentication/createAccount
// admin
rootRouter.use("/admin/dashboard" , AdminDashboardRoutes) // tổng số lượng user , restaurant , shipper , orderStatus , totalRevenue  /api/admin/dashboard/total
rootRouter.use("/admin/userAndPartness" , AdminUsersRoutes ) // info user and restaurant 
rootRouter.use("/admin/managerOrder" , AdminManagerOrderRoutes ) // info order /api/admin/managerOrder/infoOrder
rootRouter.use("/admin/saleCode" , SaleCodeRoutes) // info saleCode /api/admin/saleCode/saleCode
rootRouter.use("/admin/analytics" , AdminAnalyticsRoutes) // thống kê doanh thu /api/admin/analytics/data
// restaurant
rootRouter.use("/restaurant/dashboard" , DashboardRoutes) // thống kê doanh thu 
rootRouter.use("/restaurant/managerOrder" , ManagerOrderRoutes)
rootRouter.use("/restaurant/managerMenu" , ManagerMenuRoutes)
rootRouter.use("/restaurant/chatbot" , chatbotDashboardRoutes) // chat box AI /api/restaurant/chatbot/revenue-dashboard-chatbot
rootRouter.use("/restaurant/chatbot" , chatbotManagerMenuRoutes) // chat box AI /api/restaurant/chatbot/ChatbotSelling
rootRouter.use("/restaurant/infoRestaurant" , infoUserInRestaurantService)
// shipper
rootRouter.use("/shipper/dashboard" , shipperDashboardRoutes)
rootRouter.use("/shipper/ordering" , OrderingRoutes) // giao hàng của shipper
rootRouter.use("/shipper/navbar" , shipperNavbarRoutes)
rootRouter.use("/shipper/conversation" , shipperConversation)
// user
rootRouter.use("/user/home" , HomeRoutes) // trang home /api/user/home/getListRestaurant?lat=10&lng=20
rootRouter.use("/user/infoRestaurant" , InfoRestaurantRoutes) // trang chi tiết nhà hàng /api/user/infoRestaurant/getInfoRestaurant?RestaurantId=1&CategoriesId=1
rootRouter.use("/user/cart" , cartUserRoutes) // trang giỏ hàng /api/user/cart/addItemsToCart?UserId=1&RestaurantId=1&MenuItemId=1&Quantity=1
rootRouter.use("/user/info" , infoUserRoutes) // trang thông tin cá nhân /api/user/info/addAddress?UserId=1&AddressName=1&Addresses=1
rootRouter.use("/user/deliveries" , deliveriesRoutes) // trang giao hàng /api/user/deliveries/getLocationShipperDeliveries?OrderId=1&UserId=1
rootRouter.use("/user/aiChatBox" , aiChatBoxRoutes) // chat box AI /api/user/aiChatBox/chatBoxAISuggestItemsRestaurant?RestaurantId=1&MessageUser=hello
rootRouter.use("/user/desOrderItems" , desOrderItemsRoutes) // trang đánh giá sản phẩm /api/user/desOrderItems/addProductReview
rootRouter.use("/user/conversation" , conversation)
export default rootRouter;
