import { Socket } from "socket.io";
import { SOCKET_EVENTS } from "../../events";

export const UpdateNextStatusOrder = (socket : Socket)=>{
    socket.on(SOCKET_EVENTS.ORDER_DELIVERY_STATUS_UPDATE_JOIN , async({orderId} : {orderId : string | number})=>{
        if(!socket.user){
            socket.emit(SOCKET_EVENTS.SOCKET_ERROR , {message : "chưa đăng nhập"});
            return
        }
        const parsedOrderId = Number(orderId)
        if(!Number.isInteger(parsedOrderId) || parsedOrderId <= 0){
            socket.emit(SOCKET_EVENTS.SOCKET_ERROR , {message : "orderId ko hợp lệ"});
            return
        }
        // chỉ có shipper có orderId đơn hàng đó mới xem dc
        await socket.join(`order:${parsedOrderId}`)
    })
    socket.on(SOCKET_EVENTS.ORDER_DELIVERY_STATUS_UPDATE_SUCCESS , async({orderId} : {orderId : string | number})=>{
        const parsedOrderId = Number(orderId)
        await socket.leave(`order:${parsedOrderId}`)
    })
}