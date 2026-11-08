import { Request, Response } from "express";
import { InfoUserInRestaurantService } from "../../../services/restaurant/infoUserInRestaurant/infoUserInRestaurant.service";
import { StatusCodes } from "http-status-codes";
export class InfoUserInRestaurantController{
    private infoUserInRestaurantService : InfoUserInRestaurantService
    constructor(){
        this.infoUserInRestaurantService = new InfoUserInRestaurantService()
    }
    getInfoUser = async(req : Request , res : Response)=>{
        try{
            const UserId = req.query.UserId as string
            if(!UserId){
                return res.status(StatusCodes.BAD_REQUEST).json({message : "Thiếu UserId trong Yêu cầu!"});
            }
            const result = await this.infoUserInRestaurantService.getInfoUser(UserId)
            return res.status(StatusCodes.OK).json(result)
        }catch(err : any){
            return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({message: err.message || "Lỗi máy chủ khi lấy dữ liệu"});
        }
    }
    updateInfoUser = async(req : Request , res : Response)=>{
        try{
            const {UserId , FullName , NumberPhone , Email} = req.body;
            if(!UserId){
                return res.status(StatusCodes.BAD_REQUEST).json({message : "vui lòng đăng nhập"})
            }
            if(!FullName || !NumberPhone || !Email){
                return res.status(StatusCodes.BAD_REQUEST).json({message : "vui lòng điền đầy đủ thông tin!"});
            }
            const result = await this.infoUserInRestaurantService.updateInfoUser(UserId , FullName , NumberPhone , Email)
            return res.status(StatusCodes.OK).json(result)
        }catch(err : any){
            return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({message: err.message || "Lỗi máy chủ khi cập nhật dữ liệu"});
        }
    }
    changePassword = async(req : Request , res : Response)=>{
        try{
            const {UserId , oldPassword , newPassword} = req.body;
            if(!UserId || !oldPassword || !newPassword){
                return res.status(StatusCodes.BAD_REQUEST).json({message : "Thiếu thông tin trong Yêu cầu!"});
            }
            if(newPassword.length < 6){ // check password must >= 6
                return res.status(StatusCodes.BAD_REQUEST).json({message : "Mật khẩu mới phải có ít nhất 6 ký tự"})
            }
            if(newPassword === oldPassword){
                return res.status(StatusCodes.BAD_REQUEST).json({message : "Mật khẩu mới phải khác mật khẩu cũ"})
            }
            const result = await this.infoUserInRestaurantService.changePassword(UserId , oldPassword , newPassword)
            if (!result.success) {
                return res.status(StatusCodes.BAD_REQUEST).json({ message: result.message });
            }
            return res.status(StatusCodes.OK).json(result)
        }catch(err : any){
            return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({message: err.message || "Lỗi máy chủ khi đổi mật khẩu"});
        }
    }
    getListBank = async(req : Request , res : Response)=>{
        try{
            const result = await this.infoUserInRestaurantService.getListBank();
            return res.status(StatusCodes.OK).json(result)
        }catch(err : any){
            return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({message: err.message || "Lỗi máy chủ khi lấy danh sách ngân hàng"});
        }
    }
    getInfoAccountBank = async(req : Request , res : Response)=>{
        try{
            const UserId = req.query.UserId as string;
            if(!UserId){
                return res.status(StatusCodes.BAD_REQUEST).json({message : "Thiếu UserId trong Yêu cầu!"});
            }
            const result = await this.infoUserInRestaurantService.getInfoAccountBank(UserId);
            return res.status(StatusCodes.OK).json(result)
        }catch(err : any){
            return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({message: err.message || "Lỗi máy chủ khi lấy thông tin ngân hàng"});
        }
    }
    addAccountBank = async(req : Request , res : Response)=>{
        try{
            const UserId = req.query.UserId as string;
            const { BankId , AccountName , AccountNo , Template} = req.body;
            if(!UserId){
                return res.status(StatusCodes.BAD_REQUEST).json({message : "người dùng chưa đăng nhập"});
            }
            if(!BankId || !AccountName || !AccountNo){
                return res.status(StatusCodes.BAD_REQUEST).json({message : "Thiếu thông tin trong Yêu cầu!"});
            }
            const result = await this.infoUserInRestaurantService.addAccountBank(UserId , BankId , AccountName , AccountNo , Template);
            return res.status(StatusCodes.OK).json(result)
        }catch(err : any){
            return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({message: err.message || "Lỗi máy chủ khi thêm tài khoản ngân hàng"});
        }
    }
    deleteAccountBank = async(req : Request , res : Response)=>{
        try{
            const UserId = req.query.UserId as string;
            const InfoAccountBankInRestaurantId = req.body.InfoAccountBankInRestaurantId as string;
            if(!UserId){
                return res.status(StatusCodes.BAD_REQUEST).json({message : "người dùng chưa đăng nhập"});
            }
            if(!InfoAccountBankInRestaurantId){
                return res.status(StatusCodes.BAD_REQUEST).json({message : "Thiếu InfoAccountBankInRestaurantId trong Yêu cầu!"});
            }
            const result = await this.infoUserInRestaurantService.deleteAccountBank(UserId , InfoAccountBankInRestaurantId);
            return res.status(StatusCodes.OK).json(result)
        }catch(err : any){
            return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({message: err.message || "Lỗi máy chủ khi xóa tài khoản ngân hàng"});
        }
    }
    updateAccountBank = async(req : Request , res : Response)=>{
        try{
            const UserId = req.query.UserId as string;
            const InfoAccountBankInRestaurantId = req.body.InfoAccountBankInRestaurantId as string;
            const { BankId , AccountName , AccountNo , Template} = req.body;
            if(!UserId){
                return res.status(StatusCodes.BAD_REQUEST).json({message : "người dùng chưa đăng nhập"});
            }
            if(!InfoAccountBankInRestaurantId){
                return res.status(StatusCodes.BAD_REQUEST).json({message : "Thiếu InfoAccountBankInRestaurantId trong Yêu cầu!"});
            }
            if(!BankId || !AccountName || !AccountNo || !Template){
                return res.status(StatusCodes.BAD_REQUEST).json({message : "Thiếu thông tin trong Yêu cầu!"});
            }
            const result = await this.infoUserInRestaurantService.updateAccountBank(UserId , InfoAccountBankInRestaurantId , BankId , AccountName , AccountNo , Template);
            return res.status(StatusCodes.OK).json(result)
        }catch(err : any){
            return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({message: err.message || "Lỗi máy chủ khi cập nhật tài khoản ngân hàng"});
        }
    }
}