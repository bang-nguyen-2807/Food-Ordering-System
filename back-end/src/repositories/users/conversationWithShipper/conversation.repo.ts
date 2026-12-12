import { DbHelpQueryRepo } from "../../../utils/dbHelpQueryRepo"
import sql from "mssql"
export class ConversationRepo{
    async CreateConversation({UserId , ShipperId , OrderId , Status} : {UserId : string , ShipperId : string , OrderId : string , Status : string}){ // mở cuộc trò chuyện
        const query = `
                IF EXISTS (
                SELECT 1 FROM ConversationsShipperToUser 
                WHERE ShipperId = @ShipperId AND UserId = @UserId AND OrderId = @OrderId
            )
            BEGIN
                UPDATE ConversationsShipperToUser
                SET Status = @Status
                OUTPUT INSERTED.ConversationId
                WHERE ShipperId = @ShipperId AND UserId = @UserId AND OrderId = @OrderId
            END
            ELSE
            BEGIN
                INSERT INTO ConversationsShipperToUser (Status, ShipperId, UserId, OrderId)
                OUTPUT INSERTED.ConversationId
                VALUES (@Status, @ShipperId, @UserId, @OrderId)
            END
        `
        return DbHelpQueryRepo.excuteQuery(query , [
            {name : "Status" , type : sql.NVarChar(12) , value : Status},
            {name : "ShipperId" , type : sql.Int , value : ShipperId},
            {name : "UserId" , type : sql.Int , value : UserId},
            {name : "OrderId" , type : sql.Int , value : OrderId}
        ])
    }
    async getConversationMessenger({UserId , ShipperId , OrderId } : {UserId : string , ShipperId : string , OrderId : string}){
        const query = `
            SELECT 
                CSTU.ConversationId AS ConversationId,
                CSTU.Status AS StatusConversation,
                MSTU.MessengerId AS MessengerId,
                MSTU.Descriptions AS Description,
                MSTU.Status AS StatusMessenger,
                MSTU.SenderType AS SenderType,
                MSTU.CreatedAt AS CreateAt
            FROM ConversationsShipperToUser AS CSTU
            JOIN MessengerShipperToUser AS MSTU
            ON CSTU.ConversationId = MSTU.ConversationId
            JOIN Users AS U
            ON U.UserId = CSTU.UserId
            JOIN Shipper AS S
            ON S.ShipperId = CSTU.ShipperId
            JOIN Orders AS O
            ON O.OrderId = CSTU.OrderId
            WHERE CSTU.OrderId = @OrderId AND CSTU.ShipperId = @ShipperId AND CSTU.UserId = @UserId
            ORDER BY MSTU.CreatedAt ASC
        `
        return DbHelpQueryRepo.excuteQuery(query , [
            {name : "OrderId" , type : sql.Int , value : OrderId},
            {name : "ShipperId" , type : sql.Int , value : ShipperId},
            {name : "UserId" , type : sql.Int , value : UserId}
        ])
    }
    async requestMessenger(ConversationId : string , Descriptions : string , Status : string , SenderType : string){
        const query = `
            INSERT INTO MessengerShipperToUser (Descriptions , Status , ConversationId , SenderType)
            VALUES (@Descriptions , @Status , @ConversationId , @SenderType)
        `
        return DbHelpQueryRepo.excuteNonQuery(query , [
            {name : "Descriptions" , type : sql.NVarChar(sql.MAX) , value : Descriptions},
            {name : "Status" , type : sql.NVarChar(12) , value : Status},
            {name : "ConversationId" , type : sql.Int , value : ConversationId},
            {name : "SenderType" , type : sql.NVarChar(10) , value : SenderType}
        ])
    }
}