import { Request, Response } from "express";
import { ConversationService } from "../../../services/shiper/conversationWithShipper/conversation.service";
import { StatusCodes } from "http-status-codes";
import { emitShipperConversation } from "../../../socket/emit/shipper/conversation.emit";

export class ConversationController{
    private conversationService : ConversationService
    constructor(){
        this.conversationService = new ConversationService()
    }
    CreateConversation = async(req : Request , res : Response)=>{
        try{
            const ShipperUserId = req.user?.userId;
            const {OrderId , Status} = req.body as {OrderId? : string , Status? : string};
            if(!ShipperUserId){
                return res.status(StatusCodes.UNAUTHORIZED).json({message : "login pls"});
            }
            if(!OrderId || !Status){
                return res.status(StatusCodes.BAD_REQUEST).json({message : "missing data"})
            }
            const result = await this.conversationService.CreateConversation({ShipperUserId : String(ShipperUserId) , OrderId , Status});
            if(result.length === 0){
                return res.status(StatusCodes.NOT_FOUND).json({message : "Order not found for this shipper"});
            }
            return res.status(StatusCodes.OK).json(result)
        }catch(err){
            console.log(err);
            return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({message : "Internal server error"});
        }
    }
    getConversationMessenger = async(req : Request , res : Response)=>{
        try{
            const ShipperUserId = req.user?.userId;
            const {OrderId} = req.query as {OrderId? : string};
            if(!ShipperUserId){
                return res.status(StatusCodes.UNAUTHORIZED).json({message : "login pls"});
            }
            if(!OrderId){
                return res.status(StatusCodes.BAD_REQUEST).json({message : "missing data"});
            }
            const result = await this.conversationService.getConversationMessenger({ShipperUserId : String(ShipperUserId) , OrderId});
            return res.status(StatusCodes.OK).json(result);
        }catch(err){
            console.log(err);
            return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({message : "Internal server error"});
        }
    }
    requestMessenger = async(req : Request , res : Response)=>{
        try{
            const ShipperUserId = req.user?.userId;
            const {ConversationId , Descriptions , Status} = req.body as {ConversationId? : string , Descriptions? : string , Status? : string};
            if(!ShipperUserId){
                return res.status(StatusCodes.UNAUTHORIZED).json({message : "login pls"});
            }
            if(!ConversationId || !Descriptions || !Status){
                return res.status(StatusCodes.BAD_REQUEST).json({message : "missing data"});
            }
            const result = await this.conversationService.requestMessenger({ShipperUserId : String(ShipperUserId) , ConversationId , Descriptions , Status});
            if(!result){
                return res.status(StatusCodes.NOT_FOUND).json({message : "Conversation not found for this shipper"});
            }
            emitShipperConversation({ConversationId , ShipperUserId : String(ShipperUserId) , Descriptions , Status});
            return res.status(StatusCodes.OK).json(result);
        }catch(err){
            console.log(err);
            return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({message : "Internal server error"});
        }
    }
}