import { createStore } from "redux";
import {pizzaReducer} from "./Orders/Reducer";
import { burgerReducer } from "./Orders/Reducer";
import { combineReducers } from "redux";
import logger from "redux-logger";
import { applyMiddleware } from "redux";
import { composeWithDevTools } from 'redux-devtools-extension';
import {productReducer} from "./products/productsReduser";
import { thunk } from "redux-thunk";

const rootReducer = combineReducers({
    pizza:pizzaReducer,
    burger:burgerReducer,
    products:productReducer
});

const store=createStore(rootReducer, composeWithDevTools(applyMiddleware(logger, thunk)));

export default store;