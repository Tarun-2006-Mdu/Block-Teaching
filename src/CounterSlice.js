import {createSlice} from "@reduxjs/toolkit";
let initialvalues = {
    count:0
};

const counterSlice = createSlice({
    name:"counter",
    initialState: initialvalues,
    reducers:{
        increment:(state)=>{
            state.count = state.count + 1;
        },
        decrement:(state)=>{
            state.count = state.count - 1;
        }
    }
});
export const {increment,decrement} = counterSlice.actions;
export default counterSlice.reducer;


        