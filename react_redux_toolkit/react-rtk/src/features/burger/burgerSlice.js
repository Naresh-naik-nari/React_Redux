import {createSlice} from '@reduxjs/toolkit';


const initialState = {
    burgerBase: 500
};

const burgerSlice = createSlice({
    name: 'burger',
    initialState,
    reducers: {
        orderBurger: (state) => {
            state.burgerBase -= 1;
        }
    },
    extraReducers: (builder) => {
        // Use addMatcher to respond to pizza/orderPizza action
        builder.addMatcher(
            (action) => action.type === 'pizza/orderPizza',
            (state) => {
                state.burgerBase -= 1;
            }
        );
    }
});

export default burgerSlice.reducer;
export const { orderBurger } = burgerSlice.actions;
