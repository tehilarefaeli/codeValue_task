import { combineReducers } from "redux";
import productReducer from '../store/product/reducer'



const rootReducer = combineReducers({
 productist: productReducer,
});

export type AppState = ReturnType<typeof rootReducer>;

export default rootReducer;
