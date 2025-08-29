
import { FETCH_REQUEST, FETCH_SUCCESS, FETCH_FAILURE } from './productTypes';
const fetchRequest=()=>{
    return {
        type: FETCH_REQUEST
    }
}
const fetchSuccess=(products)=>{
    return {
        type: FETCH_SUCCESS,
        payload: products
    }
}
const fetchFailure=(error)=>{
    return {
        type: FETCH_FAILURE,
        payload: error
    }
}

export { fetchRequest, fetchSuccess, fetchFailure };
