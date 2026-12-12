import { ConversationRepo } from "../../../repositories/shiper/conversationWithShipper/conversation.repo";

export class ConversationService{
    private conversationRepo : ConversationRepo
    constructor(){
        this.conversationRepo = new ConversationRepo()
    }
    async CreateConversation({ShipperUserId , OrderId , Status} : {ShipperUserId : string , OrderId : string , Status : string}){
        return this.conversationRepo.CreateConversation({ShipperUserId , OrderId , Status})
    }
    async getConversationMessenger({ShipperUserId , OrderId } : {ShipperUserId : string , OrderId : string}){
        return this.conversationRepo.getConversationMessenger({ShipperUserId , OrderId})
    }
    async requestMessenger({ShipperUserId , ConversationId , Descriptions , Status} : {ShipperUserId : string , ConversationId : string , Descriptions : string , Status : string}){
        return this.conversationRepo.requestMessenger(ShipperUserId , ConversationId , Descriptions , Status)
    }
}