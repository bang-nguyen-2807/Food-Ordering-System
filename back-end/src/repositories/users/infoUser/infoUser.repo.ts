import { Request } from "express"
import { DbHelpQueryRepo } from "../../../utils/dbHelpQueryRepo"
import sql from "mssql"
import bcrypt from "bcrypt"
export class InfoUserRepo {
    async setAddressUser(req: Request): Promise<boolean> { // thêm địa chỉ user
        const body = await req.body;
        const { AddressName, Addresses, UserId } = body;
        let query = `
            INSERT INTO UserAddress(AddressName , Addresses , UserId)
            VALUES(@AddressName , @Addresses , @UserId)
        `
        return DbHelpQueryRepo.excuteNonQuery(query, [
            { name: "AddressName", type: sql.NVarChar(200), value: AddressName },
            { name: "Addresses", type: sql.NVarChar(200), value: Addresses },
            { name: "UserId", type: sql.NVarChar(200), value: UserId }
        ])
    }
    async getAddressUser(UserId: string) { // get user's address
        const query = `
                SELECT UserAddressId , AddressName , Addresses FROM UserAddress
                WHERE UserId = @UserId
            `;
        return DbHelpQueryRepo.excuteQuery(query, [
            { name: "UserId", type: sql.Int, value: parseInt(UserId) }
        ]);
    }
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
    async deleteAddressUser(UserAddressId : string){
        const query = `
            DELETE FROM UserAddress
            WHERE UserAddressId = @UserAddressId
        `;
        return DbHelpQueryRepo.excuteNonQuery(query, [
            { name: "UserAddressId", type: sql.Int, value: parseInt(UserAddressId) }
        ]);
    }
    async UpdateInfoUser(req : Request){
        const body = await req.body;
        const {FullName , NumberPhone , Email , UserId} = body;
        const query = `
            UPDATE Users
            SET FullName = @FullName , NumberPhone = @NumberPhone , Email = @Email
            WHERE UserId = @UserId
        `;
        return DbHelpQueryRepo.excuteNonQuery(query, [
            { name: "FullName", type: sql.NVarChar(200), value: FullName },
            { name: "NumberPhone", type: sql.NVarChar(200), value: NumberPhone },
            { name: "Email", type: sql.NVarChar(200), value: Email },
            { name: "UserId", type: sql.NVarChar(200), value: UserId }
        ]);
    }
    async changePassword(UserId : string , oldPassword : string , newPassword : string){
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
    async orderAwaitingShipment(UserId : string){ // lấy đơn hàng đg chờ vận chuyển 
        const query=`
            SELECT O.OrderId , O.CreatedAt FROM Orders as O
            JOIN Users as U
            ON U.UserId = O.UserId 
            JOIN Deliveries AS D
            ON D.OrderId = O.OrderId 
            WHERE U.UserId = @UserId AND D.DeliveryStatus != 'DELIVERED'
        `
        return DbHelpQueryRepo.excuteQuery(query, [
            { name: "UserId", type: sql.Int, value: parseInt(UserId) }
        ]);
    }
    async orderCompleteShipment(UserId : string){ // đơn hàng đã giao
        const query = `
            SELECT O.OrderId, O.CreatedAt, MI.MenuItemId, MI.NameMenuItems, MI.ImageUrl, MI.Price FROM Orders as O
            JOIN Users as U
            ON U.UserId = O.UserId 
            JOIN Deliveries AS D
            ON D.OrderId = O.OrderId 
            JOIN OrderItems as OI
            ON OI.OrderId = O.OrderId
            JOIN MenuItems AS MI
            ON MI.MenuItemId = OI.MenuItemId
            WHERE U.UserId = @UserId AND D.DeliveryStatus = 'DELIVERED'
            ORDER BY O.OrderId DESC
        `
        return DbHelpQueryRepo.excuteQuery(query, [
            { name: "UserId", type: sql.Int, value: parseInt(UserId) }
        ]);
    }
}