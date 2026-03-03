import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";




interface heroVideo{
    heroVedioServicePage:{
        url:string
    },
     thumbnail:{
        url:string
    }
}

interface  upperContentBlock {
    title:string,
    subtitle:string
}


interface featuredEvent {
    title:string,
    image:{
        url:string
    }
}

interface lowerContentBlock{
    title:string,
    subtitle:string
}


interface LowerContentBLockCard{
    title:string,
    subtitle:string
}


interface appointmentSection{
    category:string,
    title:string,
    description:string,
     images:{
      url:{id:number, url:string}[]
     } 
}

interface serviceVideo{
    video:{
        url:string
    },
    thumbnail:{
        url:string
    }
   
}


interface BottomContent{
    title:string,
    subtitle:string
}

interface BottomCard{
    title:string,
    subtitle:string,
    image:{
        url:string
    }
}


interface aboutUs{
    aboutUsDescription:string
}

interface bottombanner{
    title:string,
    image:{
        url:string
    }
}




interface serviceState{
   heroVideo:heroVideo|null,
    upperContent:upperContentBlock|null,
    featuredEvents: featuredEvent[]|[],
    lowerContent :lowerContentBlock|null,
    lowerContentCard :LowerContentBLockCard[]|[],
    appointmentSection:appointmentSection|null,
    serviceVideo:serviceVideo|null,
    BottomContent:BottomContent|null,
    BottomCard:BottomCard[]|[],
    aboutUs:aboutUs|null,
    bottombanner:bottombanner|null,
    status: "idle" | "loading" | "succeeded" | "failed",
    error: string | null
}



export const fetchHeroVideo=createAsyncThunk(
    "fetch/hero-video",
    async(_,{rejectWithValue})=>{
        try{
            const response = await axios.get(`https://strapi.momentzevents.com.au/api/service-hero-vedios?populate[heroVedioServicePage]=true&populate[thumbnail]=true`)
            console.log("heroVideo",response.data.data)
            return response.data;
        }
        catch(error:any){
            return rejectWithValue('error in fetching heroVideo')

        }
    }
)


export const fetchupperContent=createAsyncThunk(
    "fetch/upper-content",
    async(_,{rejectWithValue})=>{
       try{
            const response = await axios.get(`https://strapi.momentzevents.com.au/api/services-upper-content-blocks`)
            return response.data;
        }
        catch(error:any){
            return rejectWithValue('error in fetching upper-content')

        }
    }
)



export const fetchfeaturedEvent=createAsyncThunk(
    "fetch/featuredEvent",
    async(_,{rejectWithValue})=>{
       try{
            const response = await axios.get(`https://strapi.momentzevents.com.au/api/featured-events?populate[image]=true`)
            return response.data;
        }
        catch(error:any){
            return rejectWithValue('error in fetching featuredEvents')

        }
    }
)

export const fetchlowerContent=createAsyncThunk(
    "fetch/lowerContent",
    async(_,{rejectWithValue})=>{
       try{
            const response = await axios.get(`https://strapi.momentzevents.com.au/api/service-lower-content-blocks`)
            return response.data;
        }
        catch(error:any){
            return rejectWithValue('error in fetching lowerContent')

        }
    }
)





export const fetchlowerContentCards=createAsyncThunk(
    "fetch/lowerContent-cards",
    async(_,{rejectWithValue})=>{
       try{
            const response = await axios.get(`https://strapi.momentzevents.com.au/api/service-lower-content-block-cards`)
            return response.data;
        }
        catch(error:any){
            return rejectWithValue('error in fetching lowerContentCards')

        }
    }
)


export const fetchAppointmentSection=createAsyncThunk(
    "fetch/appointmentSection",
    async(_,{rejectWithValue})=>{
       try{
            const response = await axios.get(`https://strapi.momentzevents.com.au/api/service-page-appointment-sections?populate[images]=true`)
            return response.data;
        }
        catch(error:any){
            return rejectWithValue('error in fetching appointmentSection')

        }
    }
)

export const fetchServiceVideo=createAsyncThunk(
    "fetch/serviceVideo",
    async(_,{rejectWithValue})=>{
       try{
            const response = await axios.get(`https://strapi.momentzevents.com.au/api/service-page-videos?populate[video]=true&populate[thumbnail]=true`)
            return response.data;
        }
        catch(error:any){
            return rejectWithValue('error in fetching serviceVideo')

        }
    }
)


export const fetchBottomContent=createAsyncThunk(
    "fetch/BottomContent",
    async(_,{rejectWithValue})=>{
       try{
            const response = await axios.get(`https://strapi.momentzevents.com.au/api/service-page-bottom-contents`)
            return response.data;
        }
        catch(error:any){
            return rejectWithValue('error in fetching BottomContent')

        }
    }
)


export const fetchBottomContentCards=createAsyncThunk(
    "fetch/BottomContent-card",
    async(_,{rejectWithValue})=>{
       try{
            const response = await axios.get(`https://strapi.momentzevents.com.au/api/service-page-bottom-cards?populate[image]=true`)
            return response.data;
        }
        catch(error:any){
            return rejectWithValue('error in fetching BottomContentCards')

        }
    }
)

export const fetchAboutUs=createAsyncThunk(
    "fetch/aboutUs",
    async(_,{rejectWithValue})=>{
       try{
            const response = await axios.get(`https://strapi.momentzevents.com.au/api/about-uses`)
            return response.data;
        }
        catch(error:any){
            return rejectWithValue('error in fetching aboutUs')

        }
    }
)

export const fetchBottomBanner=createAsyncThunk(
    "fetch/bottombanner",
    async(_,{rejectWithValue})=>{
       try{
            const response = await axios.get(`https://strapi.momentzevents.com.au/api/bottom-banners?populate[image]=true`)
            return response.data;
        }
        catch(error:any){
            return rejectWithValue('error in fetching bottombanner')

        }
    }
)



const initialState: serviceState={
     heroVideo:null,
    upperContent:null,
    featuredEvents: [],
    lowerContent :null,
    lowerContentCard :[],
    appointmentSection:null,
    serviceVideo:null,
    BottomContent:null,
    BottomCard:[],
    aboutUs:null,
    bottombanner:null,
    status:'idle',
    error:null
}



const serviceSlice= createSlice({
    name:'service',
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
        builder.addCase(fetchHeroVideo.pending,(state)=>{
            state.status='loading',
            state.error=null
        })
        builder.addCase(fetchHeroVideo.fulfilled,(state,action)=>{
            state.heroVideo=action.payload.data[0]
            console.log("resposneHeroVideo",state.heroVideo)
            state.error=null
        })
        builder.addCase(fetchHeroVideo.rejected,(state)=>{
            state.status='failed',
            state.error='error in api call'
        })
         builder.addCase(fetchupperContent.pending,(state)=>{
            state.status='loading',
            state.error=null
        })
        builder.addCase(fetchupperContent.fulfilled,(state,action)=>{
            state.upperContent=action.payload.data[0]
            state.error=null
        })
        builder.addCase(fetchupperContent.rejected,(state)=>{
            state.status='failed',
            state.error='error in api call'
        })
         builder.addCase(fetchfeaturedEvent.pending,(state)=>{
            state.status='loading',
            state.error=null
        })
        builder.addCase(fetchfeaturedEvent.fulfilled,(state,action)=>{
            state.featuredEvents=action.payload.data,
            state.error=null
        })
        builder.addCase(fetchfeaturedEvent.rejected,(state)=>{
            state.status='failed',
            state.error='error in api call'
        })
          builder.addCase(fetchlowerContent.pending,(state)=>{
            state.status='loading',
            state.error=null
        })
        builder.addCase(fetchlowerContent.fulfilled,(state,action)=>{
            state.lowerContent=action.payload.data[0],
            state.error=null
        })
        builder.addCase(fetchlowerContent.rejected,(state)=>{
            state.status='failed',
            state.error='error in api call'
        })
          builder.addCase(fetchlowerContentCards.pending,(state)=>{
            state.status='loading',
            state.error=null
        })
        builder.addCase(fetchlowerContentCards.fulfilled,(state,action)=>{
            state.lowerContentCard=action.payload.data,
            state.error=null
        })
        builder.addCase(fetchlowerContentCards.rejected,(state)=>{
            state.status='failed',
            state.error='error in api call'
        })
           builder.addCase(fetchAppointmentSection.pending,(state)=>{
            state.status='loading',
            state.error=null
        })
        builder.addCase(fetchAppointmentSection.fulfilled,(state,action)=>{
            state.appointmentSection=action.payload.data[0],
            state.error=null
        })
        builder.addCase(fetchAppointmentSection.rejected,(state)=>{
            state.status='failed',
            state.error='error in api call'
        })
          builder.addCase(fetchServiceVideo.pending,(state)=>{
            state.status='loading',
            state.error=null
        })
        builder.addCase(fetchServiceVideo.fulfilled,(state,action)=>{
            state.serviceVideo=action.payload.data[0],
            state.error=null
        })
        builder.addCase(fetchServiceVideo.rejected,(state)=>{
            state.status='failed',
            state.error='error in api call'
        })
         builder.addCase(fetchBottomContent.pending,(state)=>{
            state.status='loading',
            state.error=null
        })
        builder.addCase(fetchBottomContent.fulfilled,(state,action)=>{
            state.BottomContent=action.payload.data[0],
            state.error=null
        })
        builder.addCase(fetchBottomContent.rejected,(state)=>{
            state.status='failed',
            state.error='error in api call'
        })
          builder.addCase(fetchBottomContentCards.pending,(state)=>{
            state.status='loading',
            state.error=null
        })
        builder.addCase(fetchBottomContentCards.fulfilled,(state,action)=>{
            state.BottomCard=action.payload.data,
            state.error=null
        })
        builder.addCase(fetchBottomContentCards.rejected,(state)=>{
            state.status='failed',
            state.error='error in api call'
        })

         builder.addCase(fetchAboutUs.pending,(state)=>{
            state.status='loading',
            state.error=null
        })
        builder.addCase(fetchAboutUs.fulfilled,(state,action)=>{
            state.aboutUs=action.payload.data[0],
            state.error=null
        })
        builder.addCase(fetchAboutUs.rejected,(state)=>{
            state.status='failed',
            state.error='error in api call'
        })
         builder.addCase(fetchBottomBanner.pending,(state)=>{
            state.status='loading',
            state.error=null
        })
        builder.addCase(fetchBottomBanner.fulfilled,(state,action)=>{
            state.bottombanner=action.payload.data[0],
            state.error=null
        })
        builder.addCase(fetchBottomBanner.rejected,(state)=>{
            state.status='failed',
            state.error='error in api call'
        })
    }
})



export default serviceSlice.reducer