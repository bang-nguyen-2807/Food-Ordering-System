import { Socket } from "socket.io";
import { SOCKET_EVENTS } from "../../events";
export const ConversationShipperWithUserHandle = (socket : Socket)=>{
    socket.on(SOCKET_EVENTS.SHIPPER_CONVERSATION_JOIN , async({ConversationId , ShipperUserId} : {ConversationId : string , ShipperUserId : string})=>{
        if(!ShipperUserId || !ConversationId){
            socket.emit(SOCKET_EVENTS.SOCKET_ERROR , {message : "ConversationId hoặc ShipperUserId ko hợp lệ"});
            return
        }
        if(!ShipperUserId){
            socket.emit(SOCKET_EVENTS.SOCKET_ERROR , {message : "ShipperUserId ko hợp lệ"});
            return
        }
        const parsedConversationId = Number(ConversationId)
        if(!Number.isInteger(parsedConversationId) || parsedConversationId <= 0){
            socket.emit(SOCKET_EVENTS.SOCKET_ERROR , {message : "ConversationId ko hợp lệ"});
            return
        }
        await socket.join(`conversation:${parsedConversationId}`)
    })
    socket.on(SOCKET_EVENTS.SHIPPER_CONVERSATION_SUCCESS , async({ConversationId } : {ConversationId : string})=>{
        const parsedConversationId = Number(ConversationId)
        await socket.leave(`conversation:${parsedConversationId}`)
    })
}