import {createSlice} from "@reduxjs/toolkit"

const jwtSlice=createSlice({
     name:"jwt",
     initialState:sessionStorage.getItem("token"),
     reducers:{
        setJwt:(state,action)=>{
            state=action.payload
            return  state
        },
        removeJwt:(state)=>{
            state=''
            return state
        }
     } 
});
export const {setJwt,removeJwt}=jwtSlice.actions
export default jwtSlice;