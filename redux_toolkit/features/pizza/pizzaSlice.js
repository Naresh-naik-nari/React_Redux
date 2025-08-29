const createSlice = require('@reduxjs/toolkit').createSlice;

const initialState = {
    pizzaBase: 1000
};

const pizzaSlice = createSlice({
    name: 'pizza',
    initialState,
    reducers: {
        orderPizza: (state) => {
            state.pizzaBase -= 1;
        }
    },
    extraReducers: (builder) => {
        // Use addMatcher to respond to burger/orderBurger action
        builder.addMatcher(
            (action) => action.type === 'burger/orderBurger',
            (state) => {
                state.pizzaBase -= 1;
            }
        );
    }
});

console.log('Pizza Slice:', pizzaSlice);
module.exports = pizzaSlice.reducer;
module.exports.pizzaActions = pizzaSlice.actions;
