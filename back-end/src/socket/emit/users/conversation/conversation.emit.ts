import { SOCKET_EVENTS } from "../../../events";
import { getIO } from "../../../socket"

export const emitConversationUserWithShipper = ({ConversationId , Descriptions , Status} : {ConversationId : string | number , Descriptions : string , Status : string})=>{
    const io = getIO();
    io.to(`conversation:${ConversationId}`).emit(SOCKET_EVENTS.USER_CONVERSATION , {
        ConversationId,
        Descriptions,
        Status
    });
} 