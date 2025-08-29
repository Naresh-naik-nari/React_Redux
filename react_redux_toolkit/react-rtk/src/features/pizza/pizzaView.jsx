import React from "react";
import { useSelector,useDispatch } from "react-redux";
import { orderPizza,customer_choice } from "./pizzaSlice"; // Assuming you have a pizzaSlice.js file with an orderPizza action


function PizzaView() {
    const numOfPizzas = useSelector((state) => state.pizza.numOfPizzas);
    const dispatch = useDispatch();
    const [number, setNumber] = React.useState(1);

    const handleChange = (e) => {
        setNumber(e.target.value);
    };

    return (
        <div>
            <h2>Number of Pizzas: {numOfPizzas}</h2>
            <input type="text" onChange={handleChange} value={number} />
            <button onClick={() => dispatch(customer_choice(Number(number)))}>
                Choose Pizza
            </button>
            <button onClick={() => dispatch(orderPizza())}>Order Pizza</button>
        </div>
    );
}

export default PizzaView;
