import { InfoUserInRestaurantRepo } from "../../../repositories/restaurant/infoUserInRestaurant/infoUserInRestaurant.repo";

export class InfoUserInRestaurantService{
    private infoUserInRestaurantRepo : InfoUserInRestaurantRepo;
    constructor(){
        this.infoUserInRestaurantRepo = new InfoUserInRestaurantRepo();
    }
    async getInfoUser(UserId : string){
        return await this.infoUserInRestaurantRepo.getInfoUser(UserId);
    }
    async updateInfoUser(UserId : string , FullName : string , NumberPhone : string , Email : string){
        return await this.infoUserInRestaurantRepo.updateInfoUser(UserId , FullName , NumberPhone , Email);
    }
    async changePassword(UserId : string , oldPassword : string , newPassword : string){
        const result = await this.infoUserInRestaurantRepo.changePassword(UserId , oldPassword ,newPassword);
        if(result){
            return {
                message : "Change password successfully",
                success : true
            }
        }
        return {
            message : "Change password failed",
            success : false
        }
    }
    async getListBank(){
        const banks = await this.infoUserInRestaurantRepo.getListBank();
        if(!banks && banks.length === 0){
            throw new Error("danh sách ngân hàng trống");
        }
        return banks;
    }
    async getInfoAccountBank(UserId : string){
        const result = await this.infoUserInRestaurantRepo.getInfoAccountBank(UserId);
        if(!result || result.length === 0){
            throw new Error("Người dùng không có quyền truy cập thông tin ngân hàng");
        }
        return result;
    }
    async addAccountBank(UserId : string , BankId : string , AccountName : string , AccountNo : string , Template : string){
        const result = await this.infoUserInRestaurantRepo.addAccountBank(UserId , BankId , AccountName , AccountNo , Template);
        return result;
    }
    async deleteAccountBank(UserId : string , InfoAccountBankInRestaurantId : string){
        const result = await this.infoUserInRestaurantRepo.deleteAccountBank(UserId , InfoAccountBankInRestaurantId);
        return result;
    }
    async updateAccountBank(UserId : string , InfoAccountBankInRestaurantId : string , BankId : string , AccountName : string , AccountNo : string , Template : string){
        const result = await this.infoUserInRestaurantRepo.updateAccountBank(UserId , InfoAccountBankInRestaurantId , BankId , AccountName , AccountNo , Template);
        return result;
    }
}