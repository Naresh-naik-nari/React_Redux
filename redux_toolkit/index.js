const store = require('./app/store'); 
const { fetchProducts } = require('./features/products/productSlice');
const pizzaActions = require('./features/pizza/pizzaSlice').pizzaActions;
const burgerActions = require('./features/burger/burgerSlice').burgerActions;

console.log('Store:', store.getState());
const unsubscribe=store.subscribe(() => {
    console.log('Updated Store:', store.getState());
});

store.dispatch(fetchProducts()).then(() => {
    console.log('Products fetched successfully', store.getState());
});

// store.dispatch(pizzaActions.orderPizza());
// store.dispatch(burgerActions.orderBurger());
unsubscribe()
