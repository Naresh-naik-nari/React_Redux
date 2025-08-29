import React from "react";
import { useSelector,useDispatch } from "react-redux";
import { orderBurger } from "./burgerSlice";

function BurgerView() {
    const burgerBase = useSelector((state) => state.burger.burgerBase);
    const dispatch = useDispatch();

    return (
        <div>
            <h2>Number of Burgers: {burgerBase}</h2>
            <button onClick={() => dispatch(orderBurger())}>Order Burger</button>
        </div>
    );
}

export default BurgerView;
