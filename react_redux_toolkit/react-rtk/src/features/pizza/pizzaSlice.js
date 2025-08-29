import {createSlice} from '@reduxjs/toolkit';

const initialState = {
    numOfPizzas: 1000
};

const pizzaSlice = createSlice({
    name: 'pizza',
    initialState,
    reducers: {
        orderPizza: (state) => {
            state.numOfPizzas -= 1;
        },
        customer_choice: (state, action) => {
            state.numOfPizzas -= action.payload;
        }
    },
});

export default pizzaSlice.reducer;
export const { orderPizza , customer_choice } = pizzaSlice.actions;
