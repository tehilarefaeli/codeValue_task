

import {
    LOAD_PRODUCTS
}from './constant'

export interface ListProduct {
 type: typeof LOAD_PRODUCTS
}


export type ListObject = {
    id: Number, 
    name: String,
    descrition?:String
    price: Number,
    createDate: Date,
    img?:any

}

export interface StateI{
    productist:ListObject[]
}
