import axios from "axios";
import { FETCH_REQUEST, FETCH_SUCCESS, FETCH_FAILURE } from "./productTypes";
import { fetchRequest, fetchSuccess, fetchFailure } from "./productAction";

const initialState = {
    loading: false,
    products: [],
    error: false
};

export const productReducer = (state = initialState, action) => {
    switch (action.type) {
        case FETCH_REQUEST:
            return {
                ...state,
                loading: true,
                error: null
            };
        case FETCH_SUCCESS:
            return {
                ...state,
                loading: false,
                products: action.payload
            };
        case FETCH_FAILURE:
            return {
                ...state,
                loading: false,
                error: action.payload
            };
        default:
            return state;
    }
};

export const fetchProducts = () => {
    return (dispatch) => {
        dispatch(fetchRequest());
        axios.get('https://fakestoreapi.com/products')
            .then(res => {
                const products = res.data;
                console.log(products);
                dispatch(fetchSuccess(products));
            })
            .catch(err => {
                const error = err.message;
                dispatch(fetchFailure(error));
            });
    };
};

