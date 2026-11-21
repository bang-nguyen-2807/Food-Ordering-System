import { getAccessToken } from "@/features/util/getAccessKey";
import { io, type Socket } from "socket.io-client";

let socket : Socket | null = null;
export const getSocket = () : Socket | null =>{ // kết nối socket.io với server
    if(typeof window === "undefined"){
        return null;
    }
    if(!socket){
        socket = io(
            process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000",
            {
                auth : {token : getAccessToken()},
                transports : ["websocket" , "polling"],
                autoConnect : false
            }
        )
    }
    return socket;
}
export const disconnectSocket = ()=>{ // ngắt kết nối socket.io
    socket?.disconnect();
    socket = null;
}