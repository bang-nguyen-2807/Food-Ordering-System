import { DesOrderItemsRepo } from "../../../repositories/users/desOrderItems/desOrderItems.repo";

export class DesOrderItemsService{
    private desOrderItemsRepo : DesOrderItemsRepo;
    constructor() {
        this.desOrderItemsRepo = new DesOrderItemsRepo();
    }
    async addProductReview(OrderId : number, MenuItemId : number , UserId : number , StarReview : number , TextReview : string , ImageUrl : string){
        const result = await this.desOrderItemsRepo.addProductReview(OrderId , MenuItemId , UserId , StarReview , TextReview , ImageUrl);
        return result;
    }
    async getListReview(RestaurantId : string, MenuItemId : string){
        const result = await this.desOrderItemsRepo.getListReview(RestaurantId , MenuItemId);
        return result;
    }
    async getSumReview(RestaurantId : string){
        const result = await this.desOrderItemsRepo.getSumReview(RestaurantId);
        return result;
    }
    async getCountStarReview(RestaurantId : string){
        const result = await this.desOrderItemsRepo.getCountStarReview(RestaurantId);
        return result;
    }
}