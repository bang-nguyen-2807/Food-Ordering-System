import { Request, Response } from "express";
import { ConversationService } from "../../../services/users/conversationWithShipper/conversation.service";
import { StatusCodes } from "http-status-codes";
import { emitConversationUserWithShipper } from "../../../socket/emit/users/conversation/conversation.emit";

export class ConversationController{
    private conversationService : ConversationService
    constructor(){
        this.conversationService = new ConversationService()
    }
    CreateConversation = async(req : Request , res : Response)=>{
        try{
            const body = req.body;
            const {UserId , ShipperId , OrderId , Status} = body
            if(!UserId || !ShipperId || !OrderId || !Status){
                return res.status(StatusCodes.BAD_REQUEST).json({message : "missing data"})
            }
            if(!UserId){
                return res.status(StatusCodes.BAD_GATEWAY).json({message : "login pls"})
            }
            const result = await this.conversationService.CreateConversation({UserId , ShipperId , OrderId , Status});
            return res.status(StatusCodes.OK).json(result)
        }catch(err){
            console.log(err);
            return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({message : "Internal server error"});
        }
    }
    getConversationMessenger = async(req : Request , res : Response)=>{
        try{
            const {UserId , ShipperId , OrderId} = req.query as {UserId? : string , ShipperId? : string , OrderId? : string};
            if(!UserId || !ShipperId || !OrderId){
                return res.status(StatusCodes.BAD_REQUEST).json({message : "missing data"});
            }
            const result = await this.conversationService.getConversationMessenger({UserId , ShipperId , OrderId});
            return res.status(StatusCodes.OK).json(result);
        }catch(err){
            console.log(err);
            return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({message : "Internal server error"});
        }
    }
    requestMessenger = async(req : Request , res : Response)=>{
        try{
            const {ConversationId , Descriptions , Status , SenderType} = req.body;
            if(!ConversationId || !Descriptions || !Status || !SenderType){
                return res.status(StatusCodes.BAD_REQUEST).json({message : "missing data"});
            }
            const result = await this.conversationService.requestMessenger({ConversationId , Descriptions , Status , SenderType});
            emitConversationUserWithShipper({ConversationId , Descriptions , Status});
            return res.status(StatusCodes.OK).json(result);
        }catch(err){
            console.log(err);
            return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({message : "Internal server error"});
        }
    }
}