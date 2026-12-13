import { SOCKET_EVENTS } from "../../events";
import { getIO } from "../../socket"
export const emitShipperConversation = ({ConversationId , ShipperUserId , Descriptions ,Status} : {ConversationId : string | number , ShipperUserId : string , Descriptions : string , Status : string}) =>{
    const io = getIO();
    io.to(`conversation:${ConversationId}`).emit(SOCKET_EVENTS.SHIPPER_CONVERSATION , {
        ConversationId , ShipperUserId , Descriptions , Status , updatedAt: new Date().toISOString() 
    });
}