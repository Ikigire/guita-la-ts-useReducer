import { db } from "../data/db";
import { CartItem, Guitar } from "../types";

export type CartActions = 
{type: 'add-to-cart', payload: {item: Guitar}} |
{type: 'remove-from-cart', payload: {id: Guitar['id']}} |
{type: 'decrease-quantity', payload: {id: Guitar['id']}} |
{type: 'increase-quantity', payload: {id: Guitar['id']}} |
{type: 'clear-cart'} 

export type CartState = {
    data: Guitar[],
    cart: CartItem[]
} 

export const initialSate : CartState = {
    data: db,
    cart: []
}

const MIN_ITEMS = 1
const MAX_ITEMS = 5

export const cartReducer = (state: CartState, action: CartActions) : CartState => {
    const {type} = action

    if (type === 'add-to-cart') {
        let updatedCart: CartItem[] = [...state.cart]
        const itemExists = updatedCart.findIndex(guitar => guitar.id === action.payload.item.id)
        if(itemExists >= 0 ) { // existe en el carrito
            if(!(updatedCart[itemExists].quantity >= MAX_ITEMS))
                updatedCart[itemExists].quantity++
        } else {
            const newItem : CartItem = {...action.payload.item, quantity : 1}
            updatedCart.push(newItem)
        }

        return {
            ...state,
            cart: updatedCart
        }
    }
    if (type === 'remove-from-cart') {
        return {
            ...state,
            cart: state.cart.filter(guitar => guitar.id !== action.payload.id)
        }
    }
    if (type === 'decrease-quantity') {
        const updatedCart = state.cart.map( item => {
            if(item.id === action.payload.id && item.quantity > MIN_ITEMS) {
                return {
                    ...item,
                    quantity: item.quantity - 1
                }
            }
            return item
        })
        return {
            ...state,
            cart: updatedCart
        }
    }
    if (type === 'increase-quantity') {
        const updatedCart = state.cart.map( item => {
            if(item.id === action.payload.id && item.quantity < MAX_ITEMS) {
                return {
                    ...item,
                    quantity: item.quantity + 1
                }
            }
            return item
        })
        return {
            ...state,
            cart: updatedCart
        }
    }

    if (type === 'clear-cart') {
        return {
            ...state,
            cart: []
        }
    }

    return state
    
}