import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    items : localStorage.getItem('cart') ? JSON.parse(localStorage.getItem('cart')) : []
}

const AddToCard = createSlice({
    name : 'cart',
    initialState,
    reducers:{
        addItem:(state,action) => {
            state.items.push(action.payload)
            localStorage.setItem('cart', JSON.stringify(state.items))
        },
        removeItem:(state,action) => {
            const userData = state.items.filter(items => items.id !== action.payload.id)
            state.items = userData
            localStorage.setItem('cart', JSON.stringify(userData))
        },
        clearAll:(state,action) => {
            state.items = action.payload
        },
    }
})

export const {addItem,removeItem,clearAll} = AddToCard.actions
export default AddToCard.reducer