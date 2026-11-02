import { StatusCodes } from "http-status-codes";
import { DbHelpQueryRepo } from "../../../utils/dbHelpQueryRepo"
import sql from "mssql"
export class DesOrderItemsRepo{
    async addProductReview(OrderId : number, MenuItemId : number , UserId : number , StarReview : number , TextReview : string , ImageUrl : string){
        let queryCheckConditonAddReview = `
            SELECT 1 
                FROM Orders o
                JOIN OrderItems oi ON o.OrderId = oi.OrderId
                WHERE o.OrderId = @OrderId 
                  AND o.UserId = @UserId 
                  AND oi.MenuItemId = @MenuItemId
                  AND o.OrderStatus = 'COMPLETED'
        `
        const checkConditonAddReview = await DbHelpQueryRepo.excuteQuery(queryCheckConditonAddReview , [
            {name : "OrderId" , type : sql.Int , value : OrderId},
            {name : "MenuItemId" , type : sql.Int , value : MenuItemId},
            {name : "UserId" , type : sql.Int , value : UserId}
        ]);
        if (checkConditonAddReview.length === 0) {
            return {message : "You can not add review for this order" , status : StatusCodes.BAD_REQUEST};
        }
        
        let queryInsertReview = `
            INSERT INTO ProductReview (OrderId, MenuItemId, UserId, StarReview, TextReview, ImageUrl)
            VALUES (@OrderId, @MenuItemId, @UserId, @StarReview, @TextReview, @ImageUrl);
        `
        return DbHelpQueryRepo.excuteNonQuery(queryInsertReview , [
            {name : "OrderId" , type : sql.Int , value : OrderId},
            {name : "MenuItemId" , type : sql.Int , value : MenuItemId},
            {name : "UserId" , type : sql.Int , value : UserId},
            {name : "StarReview" , type : sql.Int , value : StarReview},
            {name : "TextReview" , type : sql.NVarChar(1000) , value : TextReview || null},
            {name : "ImageUrl" , type : sql.NVarChar(500) , value : ImageUrl || null}
        ]);
    }
    async getListReview(RestaurantId : string, MenuItemId : string){
        let queryGetListReview = `
            SELECT U.FullName , PR.StarReview , pr.TextReview , PR.CreatedAt , PR.ImageUrl , MI.NameMenuItems , MI.Price
            FROM ProductReview as PR
            JOIN Users as U
            ON PR.UserId = U.UserId
            JOIN MenuItems as MI
            ON PR.MenuItemId = MI.MenuItemId
            JOIN CategoriesRestaurant as CR
            ON MI.CategoriesRestaurantId = CR.CategoriesRestaurantId
            JOIN Restaurants AS R
            ON R.RestaurantId = CR.RestaurantId
            WHERE R.RestaurantId = @RestaurantId AND (@MenuItemId is null OR MI.MenuItemId = @MenuItemId) 
            ORDER BY PR.CreatedAt DESC
        `
        return DbHelpQueryRepo.excuteQuery(queryGetListReview , [
            {name : "RestaurantId" , type : sql.Int , value : parseInt(RestaurantId)},
            {name : "MenuItemId" , type : sql.Int , value : parseInt(MenuItemId)}
        ]);
    }
    async getSumReview(RestaurantId : string){ // lấy tổng số đánh giá
        let query = `
            SELECT 
                COUNT(PR.ProductReviewId) as SumReview FROM ProductReview as PR 
            JOIN MenuItems as MI
            ON PR.MenuItemId = MI.MenuItemId
            JOIN CategoriesRestaurant as CR
            ON MI.CategoriesRestaurantId = CR.CategoriesRestaurantId
            JOIN Restaurants AS R
            ON R.RestaurantId = CR.RestaurantId
            WHERE R.RestaurantId = @RestaurantId
        `
        return DbHelpQueryRepo.excuteQuery(query , [
            {name : "RestaurantId" , type : sql.Int , value : parseInt(RestaurantId)}
        ]);
    }
    async getCountStarReview(RestaurantId : string){ // lấy tổng số đánh giá từng sao
        let query = `
            SELECT 
                S.StarReview,
                COUNT(PR.ProductReviewId) AS TotalReview
            FROM (
                SELECT 1 AS StarReview
                UNION ALL SELECT 2
                UNION ALL SELECT 3
                UNION ALL SELECT 4
                UNION ALL SELECT 5
            ) AS S
            LEFT JOIN (
                SELECT PR.ProductReviewId, PR.StarReview
                FROM ProductReview AS PR
                JOIN MenuItems AS MI
                    ON PR.MenuItemId = MI.MenuItemId
                JOIN CategoriesRestaurant AS CR
                    ON MI.CategoriesRestaurantId = CR.CategoriesRestaurantId
                WHERE CR.RestaurantId = @RestaurantId
            ) AS PR
                ON PR.StarReview = S.StarReview
            GROUP BY S.StarReview
            ORDER BY S.StarReview DESC;
        `
        return DbHelpQueryRepo.excuteQuery(query , [
            {name : "RestaurantId" , type : sql.Int , value : parseInt(RestaurantId)}
        ]);
    }
}