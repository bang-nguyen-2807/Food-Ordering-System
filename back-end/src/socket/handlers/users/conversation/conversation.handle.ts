import { Socket } from "socket.io";
import { SOCKET_EVENTS } from "../../../events";

export const ConversationUserWithShipperHandles = (socket : Socket)=>{
    socket.on(SOCKET_EVENTS.USER_CONVERSATION_JOIN , async({ConversationId , Descriptions , Status ,} : {ConversationId: string; Descriptions: string; Status: string;})=>{
        if(!ConversationId || !Descriptions || !Status){
            socket.emit(SOCKET_EVENTS.SOCKET_ERROR , {message : "ConversationId hoặc Descriptions hoặc Status ko hợp lệ"});
            return
        }
        const parsedConversationId = Number(ConversationId)
        if(!Number.isInteger(parsedConversationId) || parsedConversationId <= 0){
            socket.emit(SOCKET_EVENTS.SOCKET_ERROR , {message : "ConversationId ko hợp lệ"});
            return
        }
        await socket.join(`conversation:${parsedConversationId}`)
    })
    socket.on(SOCKET_EVENTS.USER_CONVERSATION_SUCCESS , async({ConversationId } : {ConversationId : string})=>{
        const parsedConversationId = Number(ConversationId)
        await socket.leave(`conversation:${parsedConversationId}`)
    })
}