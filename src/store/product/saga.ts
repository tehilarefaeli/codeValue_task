import { takeLatest, put, PutEffect } from "redux-saga/effects";
import { LOAD_PRODUCTS, SET_PRODUCTS } from './constant';
import { dataList } from "../../listData";
import { ListObject } from "./type";

function* loadProductSaga(): Generator<PutEffect<any>, void, unknown> {
    try {
        const response = dataList;
        yield put({ type: SET_PRODUCTS, data: response });
        console.log("bbbb");
        
    } catch (err) {
        console.log(err);
    }
}

function* productSaga(): Generator {
    yield takeLatest(LOAD_PRODUCTS, loadProductSaga);
}

export default productSaga;
