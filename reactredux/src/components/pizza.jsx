import { useSelector,useDispatch } from "react-redux";
import { order_pizza } from "./redux";
function PizzaComponent() {
    const numOfPizzas=useSelector(state=> state.pizza.numOfPizzas);
    const dispatch=useDispatch();
  return (
    <>
    <div>
      <h1>Hook Component-{numOfPizzas}</h1>
      <p>This is a simple functional component using React Hooks.</p>
      <button onClick={() =>dispatch(order_pizza())}>Click Me</button>
    </div>
    </>
  );
}
export default PizzaComponent;