import './App.css'
import { Provider } from 'react-redux';
import store from './components/redux/store';
import PizzaComponent from './components/pizza';
import BurgerComponent from './components/burger';
import MultiputComponent from './components/multipul';
import Products from './components/products';

function App() {

  return (
    <>
    <Provider store={store}>
     {/* <PizzaComponent/> */}
     {/* <BurgerComponent/> */}
     {/* <MultiputComponent/> */}
     <Products/>
    </Provider>
    </>
  )
}

export default App
