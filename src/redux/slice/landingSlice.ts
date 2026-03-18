import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";


interface landingPage {
    title: string,
    subtitle: string,
    herovideo: {
        url: string
    },
    button1: string,
    button2: string,
}

interface landingState {
    landingData: landingPage | null,
    status: "idle" | "loading" | "succeeded" | "failed"
    error: string | null
}

const initialState: landingState = {
    landingData: null,
    status: "idle",
    error: null
}



export const fetchLandingData = createAsyncThunk(
    "fetch/landing-data",
    async (_, { rejectWithValue }) => {
        try {
            const response = await axios.get(`https://strapi.momentzevents.com.au/api/landing-heroes?populate[herovideo]=true`)
            console.log("repsonse", response.data.data)
            return response.data.data
        }
        catch (error: any) {
            return rejectWithValue("error in fetching landingPage data")

        }
    }

)

const landingSlice= createSlice({
    name:"landingData",
    initialState,
    reducers:{},
    extraReducers: (builder)=>{
        builder
        .addCase(fetchLandingData.pending,(state)=>{
            state.status="loading",
            state.error=null
        })
        .addCase(fetchLandingData.fulfilled,(state,action)=>{
            state.landingData=action.payload[0],
            state.error=null
        })
        .addCase(fetchLandingData.rejected,(state)=>{
            state.status='failed',
            state.error="error in api call"
         
        })
    }
})

export default landingSlice.reducer