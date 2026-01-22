import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "axios"

export const fetchProducts = createAsyncThunk('products', async() => {
    const API = 'https://dummyjson.com/products'
    const resp = await axios.get(API)
    return resp.data.products
})

const initialState = {
    items :[],
    status : "",
    error : null
}

const productSlice = createSlice({
    name : 'productSlice',
    initialState,
    extraReducers:(builder) => {
        builder.addCase(fetchProducts.fulfilled,(state,action) => {
            state.status = 'succeeded'
            state.items = action.payload
        })
    }

})

export default productSlice.reducer