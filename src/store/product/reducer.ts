import { dataList } from './../../listData';
import { StateI } from './type'
import { SET_PRODUCTS, DELETE_PRODUCT, FILTER_BY_PRODUCT, RESET_FILTER } from './constant'


const inisinalState: StateI = {
    productist: []
}


const reducer = (state = inisinalState, action: any) => {
    switch (action.type) {
        case SET_PRODUCTS:
            return {
                ...state,
                productist: action.data
            }
        case DELETE_PRODUCT:
            return {
                ...state,
                productist: state.productist.filter((productList: any) => productList.id !== action.action)
            }
        case FILTER_BY_PRODUCT:
            return {

                ...state,
                productist: state.productist.filter((productList: any) => productList.name.includes((action.action)))
            }
        case RESET_FILTER:
            return {
                ...state,

            }
        default:
            return {
                ...state
            }

    }
}

export default reducer

