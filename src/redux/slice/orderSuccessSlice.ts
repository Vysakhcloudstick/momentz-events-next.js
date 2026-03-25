import { Action } from "@radix-ui/react-toast";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

interface orderReferenceCard{
    id?:number,
    OrderReference:string
}

interface  orderAssitanceCard{
    id?:number,
    sendMessage:string,
     call:number
}

interface whatHappensNextSection{
   id?:number,
   EmailConfirmation:{
    description:string,
    title:string
   },
   PersonalConsultation:{
    description:string,
    title:string
   },
   DeliverySetup:{
    description:string,
    title:string
   }
}

interface seo {
    metaTitle: string;
    metaDescription: string;
    keywords: string;
    sharedImage: {
      id: number;
      url: string;
    };
}



interface orderSuccessState{
orderReferenceCardData:orderReferenceCard|null,
orderAssitanceCardData:orderAssitanceCard|null,
whatHappensNextSectionData:whatHappensNextSection|null,
seo: seo | null,
status: "idle" | "loading" | "succeeded" | "failed",
error: string | null
}

const initialState: orderSuccessState = {
    orderReferenceCardData: null,
    orderAssitanceCardData:null,
    whatHappensNextSectionData:null,
    seo: null,
    status: 'idle',
    error: null,
}


export const  fetchOrderReferenceCard= createAsyncThunk(
    "fetch/order-success",
    async(_,{rejectWithValue})=>{
        try{
            const response = await axios.get('https://strapi.momentzevents.com.au/api/checkouts')
            return response.data.data
        }
        catch(error:any){
            return rejectWithValue('error in fetching  orderReference card')
        }
    }
)

export const  fetchOrderAssitanceData= createAsyncThunk(
    "fetch/order-assitance",
    async(_,{rejectWithValue})=>{
        try{
            const response = await axios.get('https://strapi.momentzevents.com.au/api/order-success-assistance-cards')
            return response.data.data
        }
        catch(error:any){
            return rejectWithValue('error in fetching  orderAssitance card')
        }
    }
)

export const fetchwhatHappensNextCard= createAsyncThunk(
    "fetch/order-whatHappensNextCard",
    async(_,{rejectWithValue})=>{
        try{
            const response = await axios.get('https://strapi.momentzevents.com.au/api/what-happens-next-sections?populate=EmailConfirmation&populate=PersonalConsultation&populate=DeliverySetup')
            return response.data.data
        }
        catch(error:any){
            return rejectWithValue('error in fetching  whatHappensNextCard card')
        }
    }
)

export const fetchOrderSuccessSeo = createAsyncThunk(
    "fetch/order-success-seo",
    async (_, { rejectWithValue }) => {
        try {
            const response = await axios.get('https://strapi.momentzevents.com.au/api/order-success-page?populate=*')
            return response.data.data.seo
        }
        catch (error: any) {
            return rejectWithValue("error in fetching order success seo")
        }
    }
)


const orderSuccessSlice=createSlice({
    name:"order",
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
        builder.
        addCase(fetchOrderReferenceCard.pending,(state)=>{
            state.status='loading',
             state.error = null
        })
        .addCase(fetchOrderReferenceCard.fulfilled,(state,action)=>{
            state.orderReferenceCardData=action.payload[0],
             state.error = null
        })
        .addCase(fetchOrderReferenceCard.rejected,(state)=>{
             state.status='failed',
             state.error = 'error in api call'
        })
        .addCase(fetchOrderAssitanceData.pending,(state)=>{
            state.status='loading',
             state.error = null
        })
        .addCase(fetchOrderAssitanceData.fulfilled,(state,action)=>{
            state.orderAssitanceCardData=action.payload[0],
             state.error = null
        })
        .addCase(fetchOrderAssitanceData.rejected,(state)=>{
             state.status='failed',
             state.error = 'error in api call'
        })
         .addCase(fetchwhatHappensNextCard.pending,(state)=>{
            state.status='loading',
             state.error = null
        })
        .addCase(fetchwhatHappensNextCard.fulfilled,(state,action)=>{
            state.whatHappensNextSectionData=action.payload[0],
             state.error = null
        })
        .addCase(fetchwhatHappensNextCard.rejected,(state)=>{
             state.status='failed',
             state.error = 'error in api call'
        })
        .addCase(fetchOrderSuccessSeo.pending, (state) => {
            state.status = 'loading',
            state.error = null
        })
        .addCase(fetchOrderSuccessSeo.fulfilled, (state, action) => {
            state.seo = action.payload,
            state.error = null
        })
        .addCase(fetchOrderSuccessSeo.rejected, (state) => {
            state.status = 'failed',
            state.error = 'error in api call'
        })
    }
})

export default orderSuccessSlice.reducer






