import { ORDER_PIZZA, OREDR_BURGER } from "./Type"

export const order_pizza=(number)=>{
    return {
        type: ORDER_PIZZA,
        payload: number
    }
}
export const order_burger=(number)=>{
    return {
        type: OREDR_BURGER,
        payload: number
    }
}