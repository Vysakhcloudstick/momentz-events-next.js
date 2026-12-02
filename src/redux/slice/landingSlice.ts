import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";


interface SEO {
    id: number;
    metaTitle: string;
    metaDescription: string | null;
    keywords: string | null;
}

interface ServiceCard {
    id: number;
    icon: string;
    title: string;
    description: string;
}

interface AboutSection {
    id: number;
    badge?: string;
    title?: string;
    description?: string;
    serviceCards?: ServiceCard[];
}

interface landingPage {
    heroSection?: {
        id: number;
        title: string;
        subtitle: string;
        button1: string;
        button2: string;
        herovideo?: { url: string };
        video?: { url: string };
    };
    aboutSection?: AboutSection;
    seo?: SEO;
    // Keep top-level fields for backward compatibility if needed,
    // but Hero.tsx should be updated to use heroSection.
    title?: string;
    subtitle?: string;
    button1?: string;
    button2?: string;
    herovideo?: { url: string };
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
            const response = await axios.get(`https://strapi.momentzevents.com.au/api/landing-page?populate[heroSection][populate]=*&populate[aboutSection][populate][serviceCards]=*&populate[seo][populate]=*`)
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
            state.landingData=action.payload,
            state.error=null
        })
        .addCase(fetchLandingData.rejected,(state)=>{
            state.status='failed',
            state.error="error in api call"
         
        })
    }
})

export default landingSlice.reducer