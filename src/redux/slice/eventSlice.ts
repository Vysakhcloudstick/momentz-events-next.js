import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

interface eventPicturePayload {
    id?: number,
    title: string,
    category: string,
    Event: string,
    image: {
        url: string
    },
}
interface categoryPayload{
    id?:number,
    categoryTab:string,
}



interface eventState {
    eventPictureData: eventPicturePayload[],
     eventVideoData: eventVedioPayload[],
     categoryData:categoryPayload[],
    status: "idle" | "loading" | "succeeded" | "failed",
    error: string | null

}
interface eventVedioPayload {
    id?: number,
    title: string,
    category: string,
    views: string,
    duration: number,
    vedio: {
        url: string
    },
    thumbnail: {
        url: string
    }
}





const initialState: eventState = {
    eventPictureData: [],
    eventVideoData:[],
    categoryData:[],
    status: "idle",
    error: null,
}

export const fetchEventPictures = createAsyncThunk(
    "fetchEventPictures",
    async (_, { rejectWithValue }) => {
        try {
            const response = await axios.get('https://strapi.momentzevents.com.au/api/event-pictures?populate[image]=true')
            return response.data.data
        }
        catch (error: any) {
            return rejectWithValue("Error in fetching event pictures")
        }
    }
)
export const fetchEventVideos =createAsyncThunk(
    "fetchVedios",
    async(_,{rejectWithValue})=>{
        try{ 
            const response = await axios.get('https://strapi.momentzevents.com.au/api/event-videos?populate[thumbnail]=true&populate[video]=true')
            return response.data.data
        }
        catch(error:any){
            return rejectWithValue('error in fetching event vedios')

        }
    }
)
export const fetchcategories =createAsyncThunk(
    "fetchCategory",
    async(_,{rejectWithValue})=>{
        try{
            const response= await axios.get(`https://strapi.momentzevents.com.au/api/category-tabs`)
            return response.data.data
        }
        catch(error:any){
            return rejectWithValue('error in fetching categories')
        }
    }
)







const eventSlice = createSlice({

    name: 'eventPicture',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchEventPictures.pending, (state) => {
            state.status = 'loading'
        })
        builder.addCase(fetchEventPictures.fulfilled, (state, action) => {
            state.eventPictureData = action.payload,
                state.error = null
        })
        builder.addCase(fetchEventPictures.rejected, (state) => {
            state.status = 'failed'
            state.error = 'error in api call'
        })
        builder.addCase(fetchEventVideos.pending,(state)=>{
            state.status='loading'
            state.error=null
        })
        builder.addCase(fetchEventVideos.fulfilled,(state,action)=>{
            state.eventVideoData=action.payload
            state.error=null
        })
        builder.addCase(fetchEventVideos.rejected,(state)=>{
            state.status='failed'
            state.error="error in api call"
        })
        builder.addCase(fetchcategories.pending,(state)=>{
            state.status='loading',
            state.error=null
        })
        builder.addCase(fetchcategories.fulfilled,(state,action)=>{
            state.categoryData=action.payload
            state.error=null
        })
        builder.addCase(fetchcategories.rejected,(state)=>{
            state.status='failed',
            state.error= 'error in api call'
        })

    }

})

export default eventSlice.reducer