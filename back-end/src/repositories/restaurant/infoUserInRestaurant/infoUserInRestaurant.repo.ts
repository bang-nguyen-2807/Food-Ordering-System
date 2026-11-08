import { Request } from "express"
import { DbHelpQueryRepo } from "../../../utils/dbHelpQueryRepo"
import sql from "mssql"
import bcrypt from "bcrypt"
export class InfoUserInRestaurantRepo{
    async getInfoUser(UserId : string){ // get info user
        const query = `
            SELECT U.FullName , U.NumberPhone , U.Email
            FROM Users as U
            WHERE U.UserId = @UserId
        `;
        return DbHelpQueryRepo.excuteQuery(query, [
            { name: "UserId", type: sql.Int, value: parseInt(UserId) }
        ]);
    }
    async updateInfoUser(UserId : string , FullName : string , NumberPhone : string , Email : string){ // update info user
        const query = `           
            UPDATE Users
            SET FullName = @FullName , NumberPhone = @NumberPhone , Email = @Email
            WHERE UserId = @UserId
        `;
        return DbHelpQueryRepo.excuteNonQuery(query, [
            { name: "FullName", type: sql.NVarChar(200), value: FullName },
            { name: "NumberPhone", type: sql.NVarChar(200), value: NumberPhone },
            { name: "Email", type: sql.NVarChar(200), value: Email },
            { name: "UserId", type: sql.Int, value: parseInt(UserId) }
        ]);
    }
    async changePassword(UserId : string , oldPassword : string , newPassword : string){ // change password user
        const query = `
            SELECT Password
            FROM Users
            WHERE UserId = @UserId
        `;
        const user = await DbHelpQueryRepo.excuteQuery< { Password: string } >(query, [
            {name: "UserId",type: sql.Int,value: parseInt(UserId)}
        ]);
        if (!user || user.length === 0) {
            throw new Error("Người dùng không tồn tại");
        }
        // So sánh mật khẩu cũ
        const isMatch = await bcrypt.compare(oldPassword, user[0].Password);
        if (!isMatch) {
            throw new Error("Mật khẩu cũ không chính xác");
        }
        const queryChangePassword = `
            UPDATE Users
            SET Password = @newPassword
            WHERE UserId = @UserId 
        `;
        const newPasswordBcrypt = await bcrypt.hash(newPassword , 10);
        return DbHelpQueryRepo.excuteNonQuery(queryChangePassword, [
            { name: "newPassword", type: sql.NVarChar(200), value: newPasswordBcrypt },
            { name: "UserId", type: sql.Int, value: parseInt(UserId) },
        ]);
    }
    async getListBank(){ // get list bank from VietQR API
        const res = await fetch("https://api.vietqr.io/v2/banks");
        if(!res.ok){
            throw new Error("Không thể lấy danh sách ngân hàng");
        }
        const data = await res.json();
        return data.data;
    }
    async getInfoAccountBank(UserId : string){ // get info account bank of user
        const queryGetInfoAccountBank = `         
        SELECT
            IABIR.InfoAccountBankInRestaurantId ,
            IABIR.ACCOUNT_NAME,
            IABIR.ACCOUNT_NO,
            IABIR.BANK_ID,
            IABIR.TEMPLATE,
            IABIR.RestaurantId,
            R.RestaurantName
        FROM Users AS U
        JOIN RestaurantManagers AS RM
        ON U.UserId = RM.UserId
        JOIN Restaurants AS R
        ON RM.RestaurantId = R.RestaurantId
        JOIN InfoAccountBankInRestaurant AS IABIR
        ON R.RestaurantId = IABIR.RestaurantId
        WHERE U.UserId = @UserId AND U.SystemRole = 'MERCHANT'
        `;
        return DbHelpQueryRepo.excuteQuery(queryGetInfoAccountBank , [{name: "UserId",type: sql.Int,value: parseInt(UserId)}]);
    }
    async addAccountBank(UserId : string , BankId : string , AccountName : string , AccountNo : string , Template : string){ // add account bank for user
        const queryGetRestaurantId = `
            SELECT 
                R.RestaurantId 
            FROM Restaurants AS R
            JOIN RestaurantManagers AS RM 
            ON R.RestaurantId = RM.RestaurantId
            JOIN Users AS U
            ON U.UserId = RM.UserId
            WHERE U.UserId = @UserId AND U.SystemRole = 'MERCHANT'
        `;
        const restaurantIdResult = await DbHelpQueryRepo.excuteQuery<{ RestaurantId: number }>(queryGetRestaurantId, [
            { name: "UserId", type: sql.Int, value: parseInt(UserId) }
        ]);
        if (!restaurantIdResult || restaurantIdResult.length === 0) {
            throw new Error("Người dùng không tồn tại hoặc không phải là chủ nhà hàng");
        }
        const restaurantId = restaurantIdResult[0].RestaurantId;
        // Tiếp tục với việc thêm tài khoản ngân hàng
        const queryAddAccountBank = `
            INSERT INTO InfoAccountBankInRestaurant(
                RestaurantId,
                BANK_ID,
                ACCOUNT_NAME,
                ACCOUNT_NO,
                TEMPLATE
            )
            VALUES(
                ${restaurantId},
                @BankId,
                @AccountName,
                @AccountNo,
                @Template
            )
        `
        return DbHelpQueryRepo.excuteNonQuery(queryAddAccountBank, [
            { name: "BankId", type: sql.VarChar(30), value: BankId },
            { name: "AccountName", type: sql.VarChar(200), value: AccountName },
            { name: "AccountNo", type: sql.VarChar(20), value: AccountNo },
            { name: "Template", type: sql.VarChar(15), value: Template }
        ]);
    }
    async deleteAccountBank(UserId : string , InfoAccountBankInRestaurantId : string){ // delete account bank of user
        const query = `
            DELETE FROM InfoAccountBankInRestaurant
            WHERE InfoAccountBankInRestaurantId = @InfoAccountBankInRestaurantId
            AND RestaurantId IN (
                SELECT 
                    R.RestaurantId
                FROM Restaurants AS R
                JOIN RestaurantManagers AS RM 
                ON R.RestaurantId = RM.RestaurantId
                JOIN Users AS U
                ON U.UserId = RM.UserId
                WHERE U.UserId = @UserId AND U.SystemRole = 'MERCHANT'
            )
        `
        return DbHelpQueryRepo.excuteNonQuery(query, [
            { name: "InfoAccountBankInRestaurantId", type: sql.Int, value: parseInt(InfoAccountBankInRestaurantId) },
            { name: "UserId", type: sql.Int, value: parseInt(UserId) }
        ]);
    }
    async updateAccountBank(UserId : string , InfoAccountBankInRestaurantId : string , BankId : string , AccountName : string , AccountNo : string , Template : string){ // update account bank of user
        const query = `
            UPDATE InfoAccountBankInRestaurant
            SET BANK_ID = @BankId,
                ACCOUNT_NAME = @AccountName,
                ACCOUNT_NO = @AccountNo,
                TEMPLATE = @Template
            WHERE InfoAccountBankInRestaurantId = @InfoAccountBankInRestaurantId
            AND RestaurantId IN (
                SELECT 
                    R.RestaurantId
                FROM Restaurants AS R
                JOIN RestaurantManagers AS RM 
                ON R.RestaurantId = RM.RestaurantId
                JOIN Users AS U
                ON U.UserId = RM.UserId
                WHERE U.UserId = @UserId AND U.SystemRole = 'MERCHANT'
            )
        `
        return DbHelpQueryRepo.excuteNonQuery(query, [
            { name: "BankId", type: sql.VarChar(30), value: BankId },
            { name: "AccountName", type: sql.VarChar(200), value: AccountName },
            { name: "AccountNo", type: sql.VarChar(20), value: AccountNo },
            { name: "Template", type: sql.VarChar(15), value: Template },
            { name: "InfoAccountBankInRestaurantId", type: sql.Int, value: parseInt(InfoAccountBankInRestaurantId) },
            { name: "UserId", type: sql.Int, value: parseInt(UserId) }
        ]);
    }
}