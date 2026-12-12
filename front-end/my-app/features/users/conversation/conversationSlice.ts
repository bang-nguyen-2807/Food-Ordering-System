import { otimizeSliceGET, otimizeSlicePost , otimizeSliceError } from "@/features/util/helpRTK";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
export interface ConversationMessengerItem {
    ConversationId: number;
    StatusConversation: "online" | "offline";
    MessengerId: number;
    Description: string | null;
    StatusMessenger: "sent" | "received";
    SenderType: "user" | "shipper";
    CreateAt: string;
}
interface initialState {
    ConversationMessenger : ConversationMessengerItem[];
    loading : boolean;
    err : string | null,
}
export const createConversation = createAsyncThunk("/user/deliveries/conversation" , 
    async({OrderId , UserId , ShipperId , Status} : {OrderId : string , UserId : string , ShipperId : string , Status : string} , thunkAPI)=>{
        try{
            return await otimizeSlicePost<string>("/user/conversation/CreateConversation" , thunkAPI , {OrderId , UserId , ShipperId , Status})
        }
        catch(err: any) {
            return otimizeSliceError(err, thunkAPI, "Không thể tạo cuộc trò chuyện")
        }
    }
)
export const getConversationMessenger = createAsyncThunk(
    "/user/deliveries/getConversationMessenger",
    async ({ UserId, ShipperId, OrderId }: { UserId: string; ShipperId: string; OrderId: string }, thunkAPI) => {
        try {
            return await otimizeSliceGET<ConversationMessengerItem[]>(
                `/user/conversation/getConversationMessenger?UserId=${UserId}&ShipperId=${ShipperId}&OrderId=${OrderId}`,
                thunkAPI
            );
        } catch (err: any) {
            return otimizeSliceError(err, thunkAPI, "Không thể lấy tin nhắn cuộc trò chuyện");
        }
    }
)
export const requestMessenger = createAsyncThunk(
    "/user/deliveries/requestMessenger",
    async (
        { ConversationId, Descriptions, Status, SenderType }: { ConversationId: string; Descriptions: string; Status: string; SenderType: string },
        thunkAPI
    ) => {
        try {
            return await otimizeSlicePost<string>(
                "/user/conversation/requestMessenger",
                thunkAPI,
                { ConversationId, Descriptions, Status, SenderType }
            );
        } catch (err: any) {
            return otimizeSliceError(err, thunkAPI, "Không thể gửi tin nhắn");
        }
    }
)
const initialState : initialState = {
    ConversationMessenger : [],
    loading : false,
    err : null
}
const ConversationSlice = createSlice({
    name : "user/conversationSlice",
    initialState ,
    reducers : {},
    extraReducers : (builder)=>{
        builder
        // post createConversation
        .addCase(createConversation.pending , (state) =>{
            state.loading = true
        })
        .addCase(createConversation.fulfilled , (state , action)=>{
            state.loading = false;
        })
        .addCase(createConversation.rejected , (state)=>{
            state.loading = false;
        })
        // get getConversationMessenger
        .addCase(getConversationMessenger.pending , (state)=>{
            state.loading = true;
            state.err = null;
        })
        .addCase(getConversationMessenger.fulfilled , (state , action)=>{
            state.loading = false;
            state.ConversationMessenger = action.payload;
        })
        .addCase(getConversationMessenger.rejected , (state , action)=>{
            state.loading = false;
            state.err = action.payload as string;
        })
        // post requestMessenger
        .addCase(requestMessenger.pending , (state)=>{
            state.loading = true;
            state.err = null;
        })
        .addCase(requestMessenger.fulfilled , (state)=>{
            state.loading = false;
        })
        .addCase(requestMessenger.rejected , (state , action)=>{
            state.loading = false;
            state.err = action.payload as string;
        })
    }
})
export default ConversationSlice.reducer
