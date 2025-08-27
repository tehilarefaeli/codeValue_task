import {
LOAD_PRODUCTS,
 DELETE_PRODUCT,
 FILTER_BY_PRODUCT,
 RESET_FILTER
} from './constant'


import {
    ListProduct
} from './type'
export const loadPrductList=():ListProduct =>({
    type:LOAD_PRODUCTS
})

export const deleteItem=(number: number):any =>({
    type: DELETE_PRODUCT , action:number
})

export const filterByProduct = (filter:String):any =>({
    type:FILTER_BY_PRODUCT, action:filter
})

export const resetFilter=():any =>({
    type: RESET_FILTER 
})