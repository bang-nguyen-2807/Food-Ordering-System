import { Socket } from "socket.io";
import { SOCKET_EVENTS } from "../../../events";

export const createOrderAndBill = (socket : Socket)=>{
    socket.on(SOCKET_EVENTS.CREATE_ORDER_JOIN , async({RestaurantId } : {RestaurantId : string })=>{
        const restaurantId = Number(RestaurantId);
        if(!socket.user){
            socket.emit(SOCKET_EVENTS.SOCKET_ERROR , {message : "chưa đăng nhập"});
            return;
        }
        if(!Number.isInteger(restaurantId)){
            socket.emit(SOCKET_EVENTS.SOCKET_ERROR , {message : "RestaurantId không hợp lệ"});
            return;
        }
        await socket.join(`restaurant:${restaurantId}`); // tham gia room của nhà hàng đó
        console.log(`Người dùng ${socket.user.UserId} đã tham gia room restaurant:${restaurantId}`);
    })
    socket.on(SOCKET_EVENTS.CREATE_ORDER_SUCCESS , async({RestaurantId } : {RestaurantId : string })=>{
        await socket.leave(`restaurant:${RestaurantId}`); // rời khỏi room của nhà hàng đó
        console.log(`Người dùng ${socket.user?.UserId} đã rời khỏi room restaurant:${RestaurantId}`);
    })
}