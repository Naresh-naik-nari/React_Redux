const configureStore = require('@reduxjs/toolkit').configureStore;
const pizzaReducer = require('../features/pizza/pizzaSlice'); 
const burgerReducer = require('../features/burger/burgerSlice');
// const reduxlogger= require('redux-logger')
// const logger = reduxlogger.createLogger();
const productReducer = require('../features/products/productSlice');

const store=configureStore({
    reducer:{
        pizza:pizzaReducer,
        burger:burgerReducer,
        products:productReducer,
    },
    // middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(logger)
})
module.exports=store;
