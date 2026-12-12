import { DbHelpQueryRepo } from "../../../utils/dbHelpQueryRepo"
import sql from "mssql"
export class ConversationRepo{
        async CreateConversation({ShipperUserId , OrderId , Status} : {ShipperUserId : string , OrderId : string , Status : string}){ // mở cuộc trò chuyện
        const query = `
            DECLARE @ShipperId INT;
            DECLARE @UserId INT;

            SELECT @ShipperId = ShipperId FROM Shipper WHERE UserId = @ShipperUserId;
            SELECT @UserId = O.UserId
            FROM Orders AS O
            JOIN Deliveries AS D ON D.OrderId = O.OrderId
            WHERE O.OrderId = @OrderId AND D.ShipperId = @ShipperId;

            IF @ShipperId IS NOT NULL AND @UserId IS NOT NULL
            BEGIN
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
            END
        `
        return DbHelpQueryRepo.excuteQuery<{ConversationId : number}>(query , [
            {name : "Status" , type : sql.NVarChar(12) , value : Status},
            {name : "ShipperUserId" , type : sql.Int , value : ShipperUserId},
            {name : "OrderId" , type : sql.Int , value : OrderId}
        ])
    }
    async getConversationMessenger({ShipperUserId , OrderId } : {ShipperUserId : string , OrderId : string}){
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
            ON O.OrderId = CSTU.OrderId AND O.UserId = CSTU.UserId
            JOIN Deliveries AS D
            ON D.OrderId = CSTU.OrderId AND D.ShipperId = CSTU.ShipperId
            WHERE CSTU.OrderId = @OrderId AND S.UserId = @ShipperUserId
            ORDER BY MSTU.CreatedAt ASC
        `
        return DbHelpQueryRepo.excuteQuery(query , [
            {name : "OrderId" , type : sql.Int , value : OrderId},
            {name : "ShipperUserId" , type : sql.Int , value : ShipperUserId}
        ])
    }
    async requestMessenger(ShipperUserId : string , ConversationId : string , Descriptions : string , Status : string){
        const query = `
            INSERT INTO MessengerShipperToUser (Descriptions , Status , ConversationId , SenderType)
            SELECT @Descriptions, @Status, C.ConversationId, N'shipper'
            FROM ConversationsShipperToUser AS C
            JOIN Shipper AS S ON S.ShipperId = C.ShipperId AND S.UserId = @ShipperUserId
            JOIN Orders AS O ON O.OrderId = C.OrderId AND O.UserId = C.UserId
            JOIN Deliveries AS D ON D.OrderId = C.OrderId AND D.ShipperId = C.ShipperId
            WHERE C.ConversationId = @ConversationId
        `
        return DbHelpQueryRepo.excuteNonQuery(query , [
            {name : "Descriptions" , type : sql.NVarChar(sql.MAX) , value : Descriptions},
            {name : "Status" , type : sql.NVarChar(12) , value : Status},
            {name : "ConversationId" , type : sql.Int , value : ConversationId},
            {name : "ShipperUserId" , type : sql.Int , value : ShipperUserId}
        ])
    }
}