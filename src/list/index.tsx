

import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loadPrductList, deleteItem, filterByProduct, resetFilter } from '../store/product/action';
import { getProductList } from '../store/product/selector'
import { ListObject } from "../store/product/type";





const ListPage = (): any => {
    const dispatch = useDispatch();
    const list = useSelector(getProductList)
    const myList = list.productist;
    const [isOpenAdd, setIsOpenAdd] = useState(false);
    const [isShowMoreData, setIsShowMoreData] = useState(0)


    useEffect(() => {

        dispatch(loadPrductList())


    }, [])

    const handleDelete = (data: any) => {
        dispatch(deleteItem(data.id))

    }

    const handleAdd = () => {
        if (isOpenAdd) {
            setIsOpenAdd(false)
        } else {
            setIsOpenAdd(true)
        }
    }

    const handleSearchProduct = (e: string) => {
        console.log("nnnn", e);
        if (e) {
            dispatch(filterByProduct(e))

        } else {
            dispatch(resetFilter())
        }

    }

    const handleclickData = (data: ListObject) => {
       

        if (isShowMoreData == data.id) {
            setIsShowMoreData(0)
        } else {
           setIsShowMoreData(data.id as number)
        }
    }

    const listItems = myList.map((item: ListObject) =>
        <div style={{
            backgroundColor: "lightblue",
            border: "1px solid blue"

        }} className="list-div"
            onClick={() => handleclickData(item)}>
            <div style={{ display: 'flex' }}>
                <div>
                    <img style={{ width: '50px', height: '50px' }} src={item.img} />

                </div>

                <div style={{ marginTop: '10px', marginLeft: '20px' }}>

                    <div>{item.name}</div>
                    <div>{item.descrition}</div>
                </div>

                {
                    isShowMoreData >0 && item.id == isShowMoreData && <>
                    <div style={{marginLeft:'20px'}}>

                         <div>
                            {item.createDate}
                        </div>

                        <div>{item.price}</div>
                    </div>
                       
                    </>
                }


                <button onClick={() => handleDelete(item)}>Delete</button>
            </div>
        </div>
    );

    return (
        <>
            <button onClick={() => handleAdd()

            } >Add</button>{
                isOpenAdd &&
                <>
                    <div>
                        <span>id</span>
                        <input />
                    </div>
                    <div>
                        <span>Name</span>
                        <input />
                    </div>
                    <div>
                        <span>descrition</span>
                        <input />
                    </div>
                    <div>
                        <span>Date</span>
                        <input />
                    </div>
                    <div>
                        <span>price</span>
                        <input />
                    </div>
                </>
            }


            <input onBlur={(e) => handleSearchProduct(e.target.value)} placeholder="search product" />
            {listItems}
        </>


    )


}
export default ListPage
