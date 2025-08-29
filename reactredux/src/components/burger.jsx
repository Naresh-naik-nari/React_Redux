import { useSelector,useDispatch } from "react-redux";
import { order_burger } from "./redux";
function BurgerComponent() {
    const numOfBurgers=useSelector(state=> state.burger.numOfBurgers);
    const dispatch=useDispatch();
  return (
    <>
    <div>
      <h1>Hook Component-{numOfBurgers}</h1>
      <p>This is a simple functional component using React Hooks.</p>
      <button onClick={() =>dispatch(order_burger(number))}>Click Me</button>
    </div>
    </>
  );
}
export default BurgerComponent;