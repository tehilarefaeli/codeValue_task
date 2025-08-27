import { createSelector } from "reselect";

import { AppState } from "../rootReducer";


const productsList =(state:AppState) => state.productist;

export const getProductList = createSelector(productsList,(item)=>item)