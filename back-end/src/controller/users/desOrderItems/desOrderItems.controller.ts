import { StatusCodes } from "http-status-codes";
import { DesOrderItemsService } from "../../../services/users/desOrderItems/desOrderItems.Service";
import { Response, Request } from "express";

export class DesOrderItemsController{
    private desOrderItemsService : DesOrderItemsService;
    constructor() {
        this.desOrderItemsService = new DesOrderItemsService();
    }
    addProductReview = async (req : Request , res : Response)=>{
        try{
            const {OrderId , MenuItemId , UserId , StarReview , TextReview , ImageUrl} = req.body;
            if (!OrderId || !MenuItemId || !UserId || !StarReview) {
                return res.status(StatusCodes.BAD_REQUEST).json({message : "Missing required fields" , status : StatusCodes.BAD_REQUEST});
            }
            const result = await this.desOrderItemsService.addProductReview(OrderId , MenuItemId , UserId , StarReview , TextReview , ImageUrl);
            return res.status(StatusCodes.OK).json(result);
        }catch(err){
            return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({message : "Internal server error" , status : StatusCodes.INTERNAL_SERVER_ERROR});
        }
    }
    getListReview = async (req : Request , res : Response)=>{
        try{
            const {RestaurantId , MenuItemId} = req.query;
            if (!RestaurantId) {
                return res.status(StatusCodes.BAD_REQUEST).json({message : "Missing required fields" , status : StatusCodes.BAD_REQUEST});
            }
            const result = await this.desOrderItemsService.getListReview(RestaurantId as string  , MenuItemId as string );
            return res.status(StatusCodes.OK).json(result);
        }catch(err){
            return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({message : "Internal server error" , status : StatusCodes.INTERNAL_SERVER_ERROR});
        }
    }
    getSumReview = async (req : Request , res : Response)=>{
        try{
            const {RestaurantId} = req.query;
            if (!RestaurantId) {
                return res.status(StatusCodes.BAD_REQUEST).json({message : "Missing required fields" , status : StatusCodes.BAD_REQUEST});
            }
            const result = await this.desOrderItemsService.getSumReview(RestaurantId as string);
            return res.status(StatusCodes.OK).json(result);
        }catch(err){
            return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({message : "Internal server error" , status : StatusCodes.INTERNAL_SERVER_ERROR});
        }
    }
    getCountStarReview = async (req : Request , res : Response)=>{
        try{
            const {RestaurantId} = req.query;
            if (!RestaurantId) {
                return res.status(StatusCodes.BAD_REQUEST).json({message : "Missing required fields" , status : StatusCodes.BAD_REQUEST});
            }
            const result = await this.desOrderItemsService.getCountStarReview(RestaurantId as string);
            return res.status(StatusCodes.OK).json(result);
        }catch(err){
            return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({message : "Internal server error" , status : StatusCodes.INTERNAL_SERVER_ERROR});
        }
    }
}