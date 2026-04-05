import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { decrement, increment } from "../slice/counteSlice";


const Counter = () =>{
    const count = useSelector((state) => state.counter.value)
    const dispatch = useDispatch()
    return(
        <div>
            <span>{count}</span>
            <button onClick={() => dispatch(increment())}>+</button>
            <button onClick={()=>dispatch(decrement())}>-</button>
        </div>
    )
}

export default Counter