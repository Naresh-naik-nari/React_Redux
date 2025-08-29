const { default: axios } = require('axios');

const createSlice = require('@reduxjs/toolkit').createSlice;
const createAsyncThunk = require('@reduxjs/toolkit').createAsyncThunk;

const initialState = {
    loading: false,
    productList: [],
    error: null
};

const fetchProducts = createAsyncThunk('product/fetchProducts', async () => {
    return axios.get('https://fakestoreapi.com/products')
        .then(res => {
            console.log('Products:', res.data.map(product => product.title));
            return res.data;
        });
});

const productSlice = createSlice({
    name: 'product',
    initialState,
    extraReducers: (builder) => {
        builder.addCase(fetchProducts.pending, (state) => {
            state.loading = true;
        })
        builder.addCase(fetchProducts.fulfilled, (state, action) => {
            state.loading = false;
            state.productList = action.payload;
        })
        builder.addCase(fetchProducts.rejected, (state, action) => {
            state.loading = false;
            state.error = action.error.message;
        });
    }
});
console.log('Product Slice:', productSlice);
module.exports = productSlice.reducer;
module.exports.fetchProducts = fetchProducts;
