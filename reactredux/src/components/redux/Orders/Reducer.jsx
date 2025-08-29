import { ORDER_PIZZA, OREDR_BURGER } from "./Type";

const initialState = {
    numOfPizzas: 100,
    numOfBurgers: 50,
};

export const pizzaReducer=(state=initialState,action)=>{
    switch(action.type){
        case ORDER_PIZZA:
            return {
                ...state,
                numOfPizzas: state.numOfPizzas - action.payload
            };
        default:
            return state;
    }
}
export const burgerReducer=(state=initialState,action)=>{
    switch(action.type){
        case OREDR_BURGER:
            return {
                ...state,
                numOfBurgers: state.numOfBurgers - action.payload
            };
        default:
            return state;
    }
}