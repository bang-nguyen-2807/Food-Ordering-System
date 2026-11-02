import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { otimizeSliceError, otimizeSlicePost , otimizeSliceGET } from "@/features/util/helpRTK";

export interface reviewData {
    OrderId: string,
    MenuItemId: string,
    UserId: string,
    StarReview: number,
    TextReview: string,
    ImageUrl: string
}

export interface listReviewData {
    FullName: string,
    StarReview: number,
    TextReview: string,
    CreatedAt: string,
    ImageUrl: string,
    NameMenuItems: string,
    Price: number
}
export interface sumReview {
    SumReview: number
}
export interface countStarReview{
    StarReview : number,
    TotalReview : number
}
interface initialState {
    dataReview: reviewData[],
    dataListReview: listReviewData[],
    dataSumReview: sumReview[],
    dataCountStarReview: countStarReview[],
    loading: boolean,
    err: string | null,
}

const initialState: initialState = {
    dataReview: [],
    dataListReview : [],
    dataSumReview: [],
    dataCountStarReview: [],
    loading: false,
    err: null,
}
export const addReviewItems = createAsyncThunk('users/addReviewItems' , async({OrderId , MenuItemId , UserId , StarReview , TextReview , ImageUrl} : reviewData , thunkAPI)=>{
    try {
        return await otimizeSlicePost<reviewData>('/user/desOrderItems/addProductReview' , thunkAPI , {OrderId , MenuItemId , UserId , StarReview , TextReview , ImageUrl});
    } catch (err) {
        return otimizeSliceError(err, thunkAPI , "Không thể thêm đánh giá")
    }
})
export const getListReview = createAsyncThunk('users/getListReview' , async({RestaurantId , MenuItemId} : {RestaurantId : string , MenuItemId : string} , thunkAPI)=>{
    try {
        return await otimizeSliceGET<listReviewData[]>(`/user/desOrderItems/getListReview?RestaurantId=${RestaurantId}&MenuItemId=${MenuItemId}` , thunkAPI);
    } catch (err) {
        return otimizeSliceError(err, thunkAPI , "Không thể lấy danh sách đánh giá")
    }
})
export const getSumReview = createAsyncThunk('users/getSumReview' , async({RestaurantId} : {RestaurantId : string} , thunkAPI)=>{
    try {
        return await otimizeSliceGET<sumReview[]>(`/user/desOrderItems/getSumReview?RestaurantId=${RestaurantId}` , thunkAPI);
    } catch (err) {
        return otimizeSliceError(err, thunkAPI , "Không thể lấy tổng đánh giá")
    }
})
export const getCountStarReview = createAsyncThunk('users/getCountStarReview' , async({RestaurantId} : {RestaurantId : string} , thunkAPI)=>{
    try {
        return await otimizeSliceGET<countStarReview[]>(`/user/desOrderItems/getCountStarReview?RestaurantId=${RestaurantId}` , thunkAPI);
    } catch (err) {
        return otimizeSliceError(err, thunkAPI , "Không thể lấy số sao đánh giá")
    }
})
const DesOrderItemsSlice = createSlice({
    name: "DesOrderItemsSlice",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
        .addCase(addReviewItems.pending , (state)=>{
            state.loading = true;
        })
        .addCase(addReviewItems.fulfilled , (state , action)=>{
            state.loading = false;
        })
        .addCase(addReviewItems.rejected , (state , action)=>{
            state.loading = false;
        })
        // get list review order
        .addCase(getListReview.pending , (state)=>{
            state.loading = true;
        })
        .addCase(getListReview.fulfilled , (state , action)=>{
            state.loading = false;
            state.dataListReview = action.payload;
        })
        .addCase(getListReview.rejected , (state , action)=>{
            state.loading = false;
        })
        // get sum review order
        .addCase(getSumReview.pending , (state)=>{
            state.loading = true;
        })
        .addCase(getSumReview.fulfilled , (state , action)=>{
            state.loading = false;
            state.dataSumReview = action.payload;
        })
        .addCase(getSumReview.rejected , (state , action)=>{
            state.loading = false;
        })
        // get count star review order
        .addCase(getCountStarReview.pending , (state)=>{
            state.loading = true;
        })
        .addCase(getCountStarReview.fulfilled , (state , action)=>{
            state.loading = false;
            state.dataCountStarReview = action.payload;
        })
        .addCase(getCountStarReview.rejected , (state , action)=>{
            state.loading = false;
        })
    }
})

export default DesOrderItemsSlice.reducer