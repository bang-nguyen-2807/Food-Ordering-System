import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { otimizeSliceGET , otimizeSliceError , otimizeSliceUpdate , otimizeSlicePost, otimizeSliceDelete} from "@/features/util/helpRTK";
interface getInfoUser{
    FullName : string ,
    NumberPhone : string ,
    Email : string
}
export interface BankInfo { // bank info from VietQR API
  id: number;
  name: string;
  code: string;
  bin: string;
  shortName: string;
  logo: string;
  transferSupported: number; 
  lookupSupported: number;  
  short_name: string;
  support: number;
  isTransfer: number;        
  swift_code: string;
}
export interface InfoAccountBank{
    InfoAccountBankInRestaurantId : string;
    ACCOUNT_NAME : string;
    ACCOUNT_NO : string;
    BANK_ID : string;
    TEMPLATE : string;
    RestaurantId : string;
    RestaurantName : string;
}
interface initialState{
    infoUser : getInfoUser[];
    bankInfo : BankInfo[];
    infoAccountBank : InfoAccountBank[];
    loading : boolean;
    err : string | null;
}
const initialState : initialState = {
    infoUser : [],
    bankInfo : [],
    infoAccountBank : [],
    loading : false,
    err : null
}

export const getInfoUserInRestaurant = createAsyncThunk( // get info user
    "infoUserInRestaurantSlice/getInfoUserInRestaurant" ,
    async(UserId : string , thunkAPI)=>{
        try{
            return await otimizeSliceGET<getInfoUser[]>(`/restaurant/infoRestaurant/getInfoUser?UserId=${UserId}` , thunkAPI)
        }catch(err){
            return otimizeSliceError(err , thunkAPI , "Không thể lấy thông tin người dùng trong nhà hàng")
        }
    }
)
export const updateInfoUser = createAsyncThunk( // update info User
    "infoUserInRestaurantSlice/updateInfoUser",
    async({UserId , FullName , NumberPhone , Email}:{UserId : string , FullName : string , NumberPhone : string , Email : string} , thunkAPI)=>{
        try{
            return await otimizeSliceUpdate<boolean>(`/restaurant/infoRestaurant/updateInfoUser`,thunkAPI ,{ UserId, FullName, NumberPhone, Email });
        }catch(err){
            return otimizeSliceError(err , thunkAPI , "Không thể cập nhật thông tin người dùng trong nhà hàng")
        }
    }
)
export const changePassword = createAsyncThunk(// change password user
    "infoUserInRestaurantSlice/changePassword",
    async({ UserId, oldPassword, newPassword }: { UserId: string; oldPassword: string; newPassword: string }, thunkAPI) => {
        try {
            return await otimizeSliceUpdate<{ message: string; success: boolean }>(`/restaurant/infoRestaurant/changePassword`,thunkAPI ,{ UserId, oldPassword, newPassword });
        } catch (err) {
            return otimizeSliceError(err, thunkAPI, "Không thể đổi mật khẩu");
        }
    }
)
export const getListBank = createAsyncThunk( // get list bank from VietQR API
    "infoUserInRestaurantSlice/getListBank",
    async(_, thunkAPI)=>{
        try{
            return await otimizeSliceGET<BankInfo[]>(`/restaurant/infoRestaurant/getListBank` , thunkAPI)
        }catch(err){
            return otimizeSliceError(err , thunkAPI , "Không thể lấy danh sách ngân hàng")
        }
    }
)
export const getInfoAccountBank = createAsyncThunk( // get info account bank of user
    "infoUserInRestaurantSlice/getInfoAccountBank",
    async(UserId : string , thunkAPI)=>{
        try{
            return await otimizeSliceGET<InfoAccountBank[]>(`/restaurant/infoRestaurant/getInfoAccountBank?UserId=${UserId}` , thunkAPI)
        }catch(err){
            return otimizeSliceError(err , thunkAPI , "Không thể lấy thông tin tài khoản ngân hàng")
        }
    }
)
export const addAccountBank = createAsyncThunk( // add account bank of user
    "infoUserInRestaurantSlice/addAccountBank",
    async({ UserId, BankId, AccountName, AccountNo, Template }: { UserId: string; BankId: string; AccountName: string; AccountNo: string; Template: string }, thunkAPI) => {
        try {
            return await otimizeSlicePost(`/restaurant/infoRestaurant/addAccountBank?UserId=${UserId}`, thunkAPI, { BankId, AccountName, AccountNo, Template });
        } catch (err) {
            return otimizeSliceError(err, thunkAPI, "Không thể thêm tài khoản ngân hàng");
        }
    }
)
export const deleteAccountBank = createAsyncThunk( // delete account bank of user
    "infoUserInRestaurantSlice/deleteAccountBank",
    async({ UserId, InfoAccountBankInRestaurantId }: { UserId: string; InfoAccountBankInRestaurantId: string }, thunkAPI) => {
        try {
            return await otimizeSliceDelete(`/restaurant/infoRestaurant/deleteAccountBank?UserId=${UserId}`, thunkAPI, {InfoAccountBankInRestaurantId});
        } catch (err) {
            return otimizeSliceError(err, thunkAPI, "Không thể xóa tài khoản ngân hàng");
        }
    }
)
export const updateAccountBank = createAsyncThunk( // update account bank of user
    "infoUserInRestaurantSlice/updateAccountBank",
    async({ UserId, InfoAccountBankInRestaurantId, BankId, AccountName, AccountNo, Template }: { UserId: string; InfoAccountBankInRestaurantId: string; BankId: string; AccountName: string; AccountNo: string; Template: string }, thunkAPI) => {
        try {
            return await otimizeSliceUpdate(`/restaurant/infoRestaurant/updateAccountBank?UserId=${UserId}`, thunkAPI, { InfoAccountBankInRestaurantId, BankId, AccountName, AccountNo, Template });
        } catch (err) {
            return otimizeSliceError(err, thunkAPI, "Không thể cập nhật tài khoản ngân hàng");
        }
    }
)
const infoUserInRestaurantSlice = createSlice({
    name : "infoUserInRestaurantSlice" , 
    initialState,
    reducers : {},
    extraReducers : (builder)=>{
        builder
        // get info user in restaurant
        .addCase(getInfoUserInRestaurant.pending , (state)=>{
            state.loading = true;
            state.err = null;
        })
        .addCase(getInfoUserInRestaurant.fulfilled , (state , action)=>{
            state.loading = false;
            state.infoUser = action.payload;
            state.err = null;
        })
        .addCase(getInfoUserInRestaurant.rejected , (state)=>{
            state.loading = false;
        })
        // update info user 
        .addCase(updateInfoUser.pending , (state)=>{
            state.loading = true;
            state.err = null;
        })
        .addCase(updateInfoUser.fulfilled , (state)=>{
            state.loading = false; 
            state.err = null;
        })
        .addCase(updateInfoUser.rejected , (state)=>{
            state.loading = false;
        })
        // change password
        .addCase(changePassword.pending , (state)=>{
            state.loading = true;
            state.err = null;
        })
        .addCase(changePassword.fulfilled , (state)=>{
            state.loading = false;
            state.err = null;
        })
        .addCase(changePassword.rejected , (state)=>{
            state.loading = false;
        })
        // get list bank
        .addCase(getListBank.pending , (state)=>{
            state.loading = true;
            state.err = null;
        })
        .addCase(getListBank.fulfilled , (state , action)=>{
            state.loading = false;
            state.bankInfo = action.payload;
            state.err = null;
        })
        .addCase(getListBank.rejected , (state)=>{
            state.loading = false;
        })
        // get info account bank
        .addCase(getInfoAccountBank.pending , (state)=>{
            state.loading = true;
            state.err = null;
        })
        .addCase(getInfoAccountBank.fulfilled , (state , action)=>{
            state.loading = false;
            state.infoAccountBank = action.payload;
            state.err = null;
        })
        .addCase(getInfoAccountBank.rejected , (state)=>{
            state.loading = false;
        })
        // add account bank
        .addCase(addAccountBank.pending , (state)=>{
            state.loading = true;
            state.err = null;
        })
        .addCase(addAccountBank.fulfilled , (state)=>{
            state.loading = false;
            state.err = null;
        })
        .addCase(addAccountBank.rejected , (state)=>{
            state.loading = false;
        })
        // delete account bank
        .addCase(deleteAccountBank.pending , (state)=>{
            state.loading = true;
            state.err = null;
        })
        .addCase(deleteAccountBank.fulfilled , (state)=>{
            state.loading = false;
            state.err = null;
        })
        .addCase(deleteAccountBank.rejected , (state)=>{
            state.loading = false;
        })
        // update account bank
        .addCase(updateAccountBank.pending , (state)=>{
            state.loading = true;
            state.err = null;
        })
        .addCase(updateAccountBank.fulfilled , (state)=>{
            state.loading = false;
            state.err = null;
        })
        .addCase(updateAccountBank.rejected , (state)=>{
            state.loading = false;
        })
    }
})
export default infoUserInRestaurantSlice.reducer;