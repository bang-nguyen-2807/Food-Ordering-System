import { ConversationRepo } from "../../../repositories/users/conversationWithShipper/conversation.repo";

export class ConversationService{
    private conversationRepo : ConversationRepo
    constructor(){
        this.conversationRepo = new ConversationRepo()
    }
    async CreateConversation({UserId , ShipperId , OrderId , Status} : {UserId : string , ShipperId : string , OrderId : string , Status : string}){
        return this.conversationRepo.CreateConversation({UserId , ShipperId , OrderId , Status})
    }
    async getConversationMessenger({UserId , ShipperId , OrderId } : {UserId : string , ShipperId : string , OrderId : string}){
        return this.conversationRepo.getConversationMessenger({UserId , ShipperId , OrderId})
    }
    async requestMessenger({ConversationId , Descriptions , Status , SenderType} : {ConversationId : string , Descriptions : string , Status : string , SenderType : string}){
        return this.conversationRepo.requestMessenger(ConversationId , Descriptions , Status , SenderType)
    }
}