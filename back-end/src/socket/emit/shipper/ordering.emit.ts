import { SOCKET_EVENTS } from "../../events";
import { getIO } from "../../socket"

export const emitUpdateNextStatusOrder = ({orderId , userId} : {orderId : string | number , userId : string }) =>{
    const io = getIO();
    io.to(`order:${orderId}`).emit(SOCKET_EVENTS.ORDER_DELIVERY_STATUS_UPDATE , {
        orderId , userId , updatedAt: new Date().toISOString()
    });
}