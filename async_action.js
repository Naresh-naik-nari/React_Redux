const redux = require('redux');
const { createStore, applyMiddleware } = redux;
const thunk = require('redux-thunk').thunk;
const axios = require('axios');

// Initial state
const initialState = {
    lodding: false,
    error: false,
    data: []
}

// Action types
function fetch_request(){
    return{
        type: 'FETCH_REQUEST'
    }
}
function fetch_success(data){
    return{
        type: 'FETCH_SUCCESS',
        payload: data
    }
}
function fetch_failure(error){
    return{
        type: 'FETCH_FAILURE',
        payload: error
    }
}

// Reducer
// This reducer handles the state of the async action
const asyncReducer=(state=initialState,action)=>{
    switch(action.type){
        case 'FETCH_REQUEST':
            return{
                ...state,
                lodding:true,
                error:false,
            }
        case 'FETCH_SUCCESS':
            return{
                ...state,
                lodding:false,
                data: action.payload
            }
        case 'FETCH_FAILURE':
            return{
                ...state,
                lodding:false,
                error: true,
            }
        default:
            return state;
    }
}

// Async thunk action creator
const fetchData=()=>{
    return function(dispatch){
        dispatch(fetch_request());
        axios.get('https://fakestoreapi.com/products')
            .then(response => {
                const data = response.data.map((ele)=>ele.title)
                // console.log(data);
                dispatch(fetch_success(data));
            })
            .catch(error => {
                dispatch(fetch_failure(error.message));
            });

    }
}

// Thunk action creator
const store = createStore(asyncReducer, applyMiddleware(thunk));
store.subscribe(()=>{
    console.log(store.getState());
})
store.dispatch(fetchData());
