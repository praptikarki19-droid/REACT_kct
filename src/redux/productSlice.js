import { createAsyncThunk, createSlice, } from "@reduxjs/toolkit";

export const fetchProduct = createAsyncThunk("products", async () => {
    const data = await axios.get("https://dummyjson.com/products");
    return data.data.product;
});

const initialState = {
    items: [],
    status: undefined,
};

const productsSlice = createSlice({
    name: "product",
    initialState,
    extraReducers: (builder) => {
        builder.addCase(fetchProduct.fulfilled, (state, action) => {
            state.items = action.payload,
                state.status = 'Success'
        })
    }
})
export default productsSlice.reducer;
