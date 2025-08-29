import { useSelector, useDispatch } from "react-redux";
import { order_pizza } from "./redux";
import { useState } from "react";
import { order_burger } from "./redux";

function MultiputComponent() {
    const [number, setNumber] = useState(1);
    const numOfPizzas = useSelector(state => state.pizza.numOfPizzas);
    const numOfBurgers=useSelector(state=> state.burger.numOfBurgers);
    const dispatch = useDispatch();

    const handleChange = (e) => {
        setNumber(e.target.value);
    }
    return (
        <>
            <div>
                <h1>Hook Component-{numOfPizzas}</h1>
                <p>This is a simple functional component using React Hooks.</p>
                <input type="number" value={number} onChange={handleChange} />
                <button onClick={() => dispatch(order_pizza(number))}>Click Me</button>
            </div>
            <div>
                <h1>Hook Component-{numOfBurgers}</h1>
                <p>This is a simple functional component using React Hooks.</p>
                <input type="number" value={number} onChange={handleChange} />
                <button onClick={() => dispatch(order_burger(number))}>Click Me</button>
            </div>
        </>
    );
}
export default MultiputComponent;