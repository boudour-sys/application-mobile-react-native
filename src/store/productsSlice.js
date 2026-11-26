import { createSlice } from "@reduxjs/toolkit";
import products from "../data/products";

const initialState ={
	products:products,
	selectedProduct:null,

};
export const productsSlice = createSlice({
	name: 'products',
	initialState,
	reducers:{
		setSelecteProduct:(state,action)=>{
			//console.log("action",action);
			//console.log("state",state);
			const productId=action.payload;
			state.selectedProduct=state.products.find((p)=>p.id==productId);
			


		},

	},
});
export default productsSlice.reducer;