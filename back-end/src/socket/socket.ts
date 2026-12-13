
import type { Server as HttpServer } from "http";
import {Server} from "socket.io"
import { verifyToken } from "../utils/jwt";
import { UpdateOrderStatusController } from "./handlers/restaurant/managerOrder/managerOrder.handle";
import { UpdateNextStatusOrder } from "./handlers/shipper/ordering.handle";
import { createOrderAndBill } from "./handlers/users/cart/cartUser.handle";
import { UpdateOrderStatusFindingShipperController } from "./handlers/restaurant/managerOrder/managerOrderUpdateFindingShipper.handle";
import { ConversationShipperWithUserHandle } from "./handlers/shipper/conversation.handle";
import { ConversationUserWithShipperHandles } from "./handlers/users/conversation/conversation.handle";
interface SocketUser{
    UserId : number | string;
    Email : string;
    SystemRole : string;
}
declare module "socket.io" {
  interface Socket {
    user?: SocketUser;
  }
}
let io : Server | undefined;
export const getIO = ()=>{
    if(!io){
        throw new Error("Socket.io chưa được khởi tạo");
    }
    return io;
}
export const initSocket = (httpServer : HttpServer)=>{ // khởi tạo máy chủ socket.io
    io = new Server(httpServer , {
        cors:{
            origin : process.env.FRONTEND_URL || "http://localhost:3000",
            methods: ["GET", "POST" , "PUT", "DELETE"],
        }
    })
    io.use((socket , next) =>{ // kiểm tra người dùng có gửi token hợp lệ ko
        try{
            const token = socket.handshake.auth?.token || socket.handshake.headers.authorization?.replace("Bearer ", "");
            if(!token){
                return next(new Error("UNAUTHORIZED"));
            }
            const payload = verifyToken(token);
            socket.user = {
                UserId : payload.userId,
                Email : payload.email,
                SystemRole : payload.role
            }
            next();
        }catch(err){
            console.error("Lỗi xác thực socket.io: ", err);
            next(new Error("INVALID_TOKEN"));
        }
    })
    io.on("connection", async (socket)=>{
        console.log("Người dùng đã kết nối với socket.io: " + socket.id + " -  " + socket.user?.UserId);
        if (socket.user?.SystemRole === "MERCHANT") {
            await socket.join(`merchant:${socket.user?.UserId}`);
        }
        if (socket.user?.SystemRole === "SHIPPER") {
            await socket.join(`shipper:${socket.user?.UserId}`);
            await socket.join("shippers:available"); // room chung của tất cả shipper 
        }

        if (socket.user?.SystemRole === "CUSTOMER") {
            await socket.join(`user:${socket.user?.UserId}`);
        }

        if (socket.user?.SystemRole === "ADMIN") {
            await socket.join("admin");
        }
        // users
        createOrderAndBill(socket);
        ConversationUserWithShipperHandles(socket);
        // restaurant
        UpdateOrderStatusController(socket);
        UpdateOrderStatusFindingShipperController(socket);
        // shipper
        UpdateNextStatusOrder(socket);
        ConversationShipperWithUserHandle(socket);
        // admin
        socket.on("disconnect", ()=>{
            console.log("Người dùng đã ngắt kết nối với socket.io: " + socket.id);
        });
    })
    
    return io;
}