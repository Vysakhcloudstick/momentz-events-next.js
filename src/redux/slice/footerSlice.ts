import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";


interface footer {
    id?: number,
    footerContent: string,
    FooterMainIcon: {
        url: string
    },
    footerIcons: { id: number; url: string; }[]

}

interface footerServices{
    id?:number,
    ourServices:string[],
}


interface footerAddressDetails{
    id?:string,
    Email:string,
    phoneNumber:string,
    address:string

}

interface footerbusinessHour{
 id?:number,
 businessHour:string
}

interface footercopyRight{
 id?:number,
 copyRightUrl:string
}


interface footerState {
    footerData: footer| null,
    serviceLinks:footerServices[],
    footerAddressData:footerAddressDetails| null,
    footerbusinessHourData:footerbusinessHour|null,
    footercopyRightUrlData:footercopyRight|null,
    status: "idle" | "loading" | "succeeded" | "failed"
    error: string | null
}



const initialState: footerState = {
    footerData: null,
    serviceLinks:[],
    footerAddressData:null,
    footerbusinessHourData:null,
    footercopyRightUrlData:null,
    status: 'idle',
    error: null,

}


export const fetchFooterContent = createAsyncThunk(
    "fetchFooterContent",
    async (_, { rejectWithValue }) => {
        try {
            const response = await axios.get(`https://strapi.momentzevents.com.au/api/footer-contents?populate[FooterMainIcon]=true&populate[footerIcons]=true`)
            return response.data.data
        }
        catch (error: any) {
            return rejectWithValue("error in fetching footerContent")
        }
    }
)

export const fetchServiceLinks = createAsyncThunk(
    "fetchServices",
    async (_, { rejectWithValue }) => {
        try {
            const response = await axios.get(`https://strapi.momentzevents.com.au/api/service-links`)
            return response.data.data
        }
        catch (error: any) {
            return rejectWithValue("error in fetching footerServices")
        }
    }
)
export const fetchFooterAddressDetails = createAsyncThunk(
    "fetchAddressDetails",
    async (_, { rejectWithValue }) => {
        try {
            const response = await axios.get(`https://strapi.momentzevents.com.au/api/addresses`)
            return response.data.data
        }
        catch (error: any) {
            return rejectWithValue("error in fetching footerAddress")
        }
    }
)


export const fetchFooterBusinessHour = createAsyncThunk(
    "fetchBusinessHour",
    async(_,{rejectWithValue})=>{
        try{
            const response = await axios.get(`https://strapi.momentzevents.com.au/api/business-hours`)
            return response.data.data
        }
        catch(error:any){
            return rejectWithValue("error in fetching footerBusinessHour")
        }
    }
)

export const fetchCopyRightUrl = createAsyncThunk(
    "fetchCopyRighturl",
    async(_,{rejectWithValue})=>{
        try{
            const response = await axios.get(`https://strapi.momentzevents.com.au/api/copy-right-urls`)
            return response.data.data
        }
        catch(error:any){
            return rejectWithValue("error in fetching footer copyright")
        }
    }
)





const footerSlice = createSlice({
    name: "footer",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchFooterContent.pending, (state) => {
            state.status = 'loading'
        })
        builder.addCase(fetchFooterContent.fulfilled, (state, action) => {
            state.footerData = action.payload[0],
                state.error = null
        })
        builder.addCase(fetchFooterContent.rejected, (state) => {
            state.status = 'failed'
            state.error = 'error in api call'
        })
        builder.addCase(fetchServiceLinks.pending, (state) => {
            state.status = 'loading'
            state.error=null
        })
        builder.addCase(fetchServiceLinks.fulfilled, (state, action) => {
            state.serviceLinks = action.payload,
                state.error = null
        })
        builder.addCase(fetchServiceLinks.rejected, (state) => {
            state.status = 'failed'
            state.error = 'error in api call'
        })
        builder.addCase(fetchFooterAddressDetails.pending, (state) => {
            state.status = 'loading'
            state.error=null
        })
        builder.addCase(fetchFooterAddressDetails.fulfilled, (state, action) => {
            state.footerAddressData = action.payload[0]
                state.error = null
        })
        builder.addCase(fetchFooterAddressDetails.rejected, (state) => {
            state.status = 'failed'
            state.error = 'error in api call'
        })
          builder.addCase(fetchFooterBusinessHour.pending, (state) => {
            state.status = 'loading'
            state.error=null
        })
        builder.addCase(fetchFooterBusinessHour.fulfilled, (state, action) => {
            state.footerbusinessHourData = action.payload[0]
                state.error = null
        })
        builder.addCase(fetchFooterBusinessHour.rejected, (state) => {
            state.status = 'failed'
            state.error = 'error in api call'
        })
         builder.addCase(fetchCopyRightUrl.pending, (state) => {
            state.status = 'loading'
            state.error=null
        })
        builder.addCase(fetchCopyRightUrl.fulfilled, (state, action) => {
            state.footercopyRightUrlData = action.payload[0]
                state.error = null
        })
        builder.addCase(fetchCopyRightUrl.rejected, (state) => {
            state.status = 'failed'
            state.error = 'error in api call'
        })
    }
})

export default footerSlice.reducer