import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

interface logo{
    id?:number,
    image:{
        url:string
    }
}

interface logoState{
   logoImage:logo| null 
   status: "idle" | "loading" | "succeeded" | "failed"
    error:string|null
}

const initialState :logoState={
   logoImage:null,
   status:'idle',
   error:null

}

export const fetchLogo =createAsyncThunk(
    "fetchLogo",
    async(_,{rejectWithValue})=>{
        try{

            const response = await axios.get('https://strapi.momentzevents.com.au/api/logos?populate[logo]=true')
            return response.data.data
        }
        catch(error:any){
            return rejectWithValue('error in fetching logo')
        }
    }
)


const logoSlice = createSlice({
    name:"logo",
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
        builder.addCase(fetchLogo.pending,(state)=>{
            state.status='loading',
            state.error=null
        })
        .addCase(fetchLogo.fulfilled,(state,action)=>{
            state.logoImage=action.payload[0]
            state.error=null
        })
         .addCase(fetchLogo.rejected,(state)=>{
            state.status='failed'
            state.error='error in api call'
        })
    }
})


export default logoSlice.reducer

