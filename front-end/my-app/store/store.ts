import { configureStore } from "@reduxjs/toolkit";
import loginSlice from "../features/authentication/login/LoginSlice";
import createAccountSlice from "../features/authentication/createAccount/createAccountSlice";
import adminDashboardSlice from "../features/admin/dashboard/dashboardSlice";
import adminUserSlice from "../features/admin/users/UserSlice"
import adminOrderSlice from "../features/admin/order/OrderSlice"
import adminSaleSlice from "../features/admin/sales/SalesSlice"
import adminAnalyticsSlice from "../features/admin/analytics/analyticsSlice"
import restaurantDashboardSlice from "../features/restaurant/dashboard/dashboardSlice"
import restaurantManagerOrderSlice from "../features/restaurant/managerOrder/managerOrderSlice"
import restaurantManagerMenuSlice from "../features/restaurant/managerMenu/managerMenuSlice"
import dashboardShipperSlice from "../features/shipper/dashboard/dashboardSlice"
import navbarShipperSlice from "../features/shipper/navbar/navbarSlice"
import deliveringSlice from "../features/shipper/delivering/deliveringSlice"
import shipperConversationSlice from "../features/shipper/conversation/conversationSlice"
import homeUserSlice from "../features/users/home/HomeSlice"
import infoRestaurantSlice from "../features/users/infoRestaurant/infoRestaurantSlice"
import cartUserSlice from "../features/users/cartUser/cartUserSlice"
import infoUserSlice from "../features/users/infoUser/infoUserSlice"
import deliveriesSlice from "../features/users/deliveries/deliveriesSlice"
import chatBotAISlice from "../features/users/chatBotAI/chatBotAISlice"
import chatbotAiSlice from "../features/restaurant/AI_Chatbot/chatbotAISlice";
import desOrderItemsSlice from "../features/users/desOrderItems/desOrderItemsSlice";
import infoUserInRestaurantSlice from "@/features/restaurant/infoUserInRestaurant/infoUserInRestaurantSlice";
import conversationShipperWithUser from "@/features/users/conversation/conversationSlice";
export const store = configureStore({
  reducer: {
    login: loginSlice,
    createAccount: createAccountSlice,
    // admin
    adminDashboard: adminDashboardSlice,
    adminUserAndPartness : adminUserSlice,
    adminOrder : adminOrderSlice,
    adminSale : adminSaleSlice,
    adminAnalytics: adminAnalyticsSlice,
    // restaurant
    restaurantDashboard : restaurantDashboardSlice,
    restaurantManagerOrder : restaurantManagerOrderSlice,
    restaurantManagerMenu : restaurantManagerMenuSlice,
    infoUserInRestaurant : infoUserInRestaurantSlice,
    // shipper
    dashboardShipper : dashboardShipperSlice,
    navbarShipper : navbarShipperSlice,
    delivering : deliveringSlice,
    shipperConversation : shipperConversationSlice,
    chatbotAi : chatbotAiSlice,
    // user
    homeUser : homeUserSlice,
    infoRestaurant : infoRestaurantSlice,
    cartUser : cartUserSlice,
    infoUser : infoUserSlice,
    deliveries : deliveriesSlice,
    chatBotAI : chatBotAISlice,
    desOrderItems : desOrderItemsSlice,
    conversationShipperWithUser : conversationShipperWithUser,
  },
});

export type RootState = ReturnType<typeof store.getState>; // xác định kiểu dữ liệu của store
export type AppDispatch = typeof store.dispatch; // xác định kiểu dữ liệu của dispatch