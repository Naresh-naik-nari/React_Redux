const redux=require('redux');
const { createStore,combineReducers } = redux;
const reduxLogger=require('redux-logger');

const logger=reduxLogger.createLogger();
const applyMiddleware=redux.applyMiddleware;

const ORDER_PIZZA = 'ORDER_PIZZA';
const CANCEL_ORDER = 'CANCEL_ORDER';
function order_pizza() {
    return{
        type: ORDER_PIZZA,
    }
}
function cancel_order() {
    return{
        type: CANCEL_ORDER,
    }
}
function order_burger() {
    return{
        type: 'ORDER_BURGER',
    }
}

const initialStatePizza = {
    pizzaBase:100,
}
const initialStateBurger = {
    burgerBase:100,
}

const pizzaReucer=(state=initialStatePizza,action)=>{
    switch(action.type){
        case ORDER_PIZZA:
            return{
                ...state,
                pizzaBase:state.pizzaBase - 1,
            }
        case 'ORDER_BURGER':
            return{
                ...state, 
                burgerBase: state.burgerBase - 1,
            }
        default:
            return state;
    }
}
const burgerBase=(state=initialStateBurger,action)=>{
    switch(action.type){
        case 'ORDER_BURGER':
            return{
                ...state,
                burgerBase: state.burgerBase - 1,
            }
        case ORDER_PIZZA:
            return{
                ...state,
                burgerBase: state.burgerBase - 1,
            }
        default:
            return state;
    }
}

const rootReducer=combineReducers({
    pizza:pizzaReucer,
    burger:burgerBase,
})

const store=createStore(rootReducer,applyMiddleware(logger));

console.log(store.getState());
const unsubscribe=store.subscribe(()=>{})
store.dispatch(order_pizza());
store.dispatch(order_burger());
store.dispatch(cancel_order());
store.dispatch(order_pizza());


