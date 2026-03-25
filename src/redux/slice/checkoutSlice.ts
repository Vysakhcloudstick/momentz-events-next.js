import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

interface checkout {
    id?: number,

    customerInformation: {
        firstName: string,
        lastName: string,
        phoneNumber: number,
        emailAddress: string
    },

    eventInformation: {
        eventDate: string,
        eventType: string
    },
    DeliveryOptions?: {
        DeliveryDate: string,
        DeliveryTime: string,
        DeliveryAddress: string,
        DeliveryCondition: string
    },
    AdditionalInformation: {
        SpecialRequests: string,

    },
    OrderSummary: {
        category: string,
        title: string,
        quantity: number,
        rentalDays: number,
        image: {
          id:number,  url: string
        }
        price: number,
     
        Delivery: string


    }[],
    
       Subtotal: number,
        Total: number,
        OrderReference:string,
}

interface seo {
    metaTitle: string,
    metaDescription: string,
    keywords: string,
    sharedImage: {
        id: number,
        url: string
    }
}

interface checkoutState {
    checkoutData: checkout[],
    seo: seo | null,
    status: "idle" | "loading" | "succeeded" | "failed",
    error: string | null
}



const initialState: checkoutState = {
    checkoutData: [],
    seo: null,
    status: 'idle',
    error: null
}

export const addCheckoutData = createAsyncThunk<any, any>(
    "addCheckoutData",
    async (payload, { rejectWithValue }) => {
        try {
            const resposne = await axios.post('https://strapi.momentzevents.com.au/api/checkouts', payload)
            return resposne.data.data
        }
        catch (error: any) {
            return rejectWithValue("error in adding checkout data")
        }
    }

)


export const fetchCheckoutSeo = createAsyncThunk(
    "fetch/checkout-seo", async(_, { rejectWithValue }) => {
        try {
            const response = await axios.get(`https://strapi.momentzevents.com.au/api/checkout-page?populate=*`)
            return response.data.data.seo;
        } catch (error: any) {
            return rejectWithValue("Error fetching checkout SEO");
        }
    }
)



export const generateCheckoutMail = createAsyncThunk<any, any>(
    "generate/checkout-mail",
    async(payload,{rejectWithValue})=>{
        try{
    const response = await axios.post('https://strapi.momentzevents.com.au/api/checkout-email/send',payload)
    return response.data.data
        }
        catch(error:any){
            return rejectWithValue("error in generating checkout mail")

        }
    }
)


const checkoutSlice = createSlice({
    name: 'checkout',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(addCheckoutData.pending, (state) => {
                state.status = 'loading',
                    state.error = null
            })
            .addCase(addCheckoutData.fulfilled, (state, action) => {
                state.checkoutData = action.payload,
                    state.error = null
            })
            .addCase(addCheckoutData.rejected, (state) => {
                state.status = 'failed',
                    state.error = 'error in api call'
            })
            .addCase(generateCheckoutMail.pending,(state) =>{
                state.status='loading',
                state.error=null
            })
            .addCase(generateCheckoutMail.fulfilled,(state)=>{
                state.status='succeeded',
                state.error=null
            })
            .addCase(generateCheckoutMail.rejected,(state)=>{
                state.status='failed',
                state.error='error in api call'
            })
            .addCase(fetchCheckoutSeo.pending, (state) => {
                state.status = 'loading',
                state.error = null
            })
            .addCase(fetchCheckoutSeo.fulfilled, (state, action) => {
                state.seo = action.payload,
                state.error = null
            })
            .addCase(fetchCheckoutSeo.rejected, (state) => {
                state.status = 'failed',
                state.error = "error in api call"
            })
    }


})


export default checkoutSlice.reducer