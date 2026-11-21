import { getIO } from "../../../socket";
import { SOCKET_EVENTS } from "../../../events";
export const EmitOrderStatusUpdate =({orderId , orderStatus} : {orderId : string , orderStatus : string})=>{
    const io = getIO();
    io.to(`order:${orderId}`).emit(SOCKET_EVENTS.ORDER_STATUS_UPDATE , { // io.to chọn room muốn gửi dữ liệu đến
        orderId , orderStatus , updatedAt: new Date().toISOString(),
    });
}