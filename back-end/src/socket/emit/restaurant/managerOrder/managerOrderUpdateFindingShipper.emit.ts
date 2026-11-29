import { SOCKET_EVENTS } from "../../../events";
import { getIO } from "../../../socket"

export const EmitOrderStatusUpdateFindingShipper =({orderId , orderStatus} : {orderId : string , orderStatus : string})=>{
    const io = getIO();
    io.to("shippers:available").emit(SOCKET_EVENTS.ORDER_STATUS_UPDATE_FINDING_DRIVER, {orderId , orderStatus , updatedAt: new Date().toISOString(),}) // io.to chọn room muốn gửi dữ liệu đến
}