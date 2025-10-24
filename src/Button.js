import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { increment } from './CounterSlice';

function Button() {
    const dispatch = useDispatch();
    const count=useSelector((store)=>{
        return store.counter.count;
    });
  return (
    <div>
      <h1>Count: {count}</h1><br/>
      <button onClick={()=>{
        dispatch(increment());
      }}>Do Something</button>
    </div>
  )
}

export default Button
