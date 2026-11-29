import { Socket } from "socket.io";
import { SOCKET_EVENTS } from "../../../events";

export const UpdateOrderStatusFindingShipperController = (socket : Socket)=>{
    socket.on(SOCKET_EVENTS.ORDER_STATUS_UPDATE_DRIVER_JOIN , async({orderId} : {orderId: string}) => {
        const OrderId = Number(orderId);
        if(!socket.user){
            socket.emit(SOCKET_EVENTS.SOCKET_ERROR , {message : "chưa đăng nhập"});
            return;
        }
        if(!Number.isInteger(OrderId)){
            socket.emit(SOCKET_EVENTS.SOCKET_ERROR , {message : "OrderId không hợp lệ"});
            return;
        }
        await socket.join(`order:${OrderId}`); // tham gia room của đơn hàng đó
        console.log(`Người dùng ${socket.user.UserId} đã tham gia room order:${OrderId}`);
    })
    socket.on(SOCKET_EVENTS.ORDER_STATUS_UPDATE_DRIVER_SUCCESS , async({orderId} : {orderId: string}) => {
        await socket.leave(`order:${orderId}`); // rời khỏi room của đơn hàng đó
        console.log(`Người dùng ${socket.user?.UserId} đã rời khỏi room order:${orderId}`);
    });
}