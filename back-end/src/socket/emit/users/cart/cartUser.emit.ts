import { SOCKET_EVENTS } from "../../../events";
import { getIO } from "../../../socket"

export const emitCreateOrderAndBill = ({restaurantId , order} : {restaurantId : number , order : any})=>{
    const io = getIO();
    io.to(`restaurant:${restaurantId}`).emit(SOCKET_EVENTS.CREATE_ORDER , {restaurantId , order , createdAt : new Date().toISOString()}); // io.to chọn room muốn gửi dữ liệu đến
}
