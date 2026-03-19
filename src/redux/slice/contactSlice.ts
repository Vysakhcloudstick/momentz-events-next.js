import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

interface formPayload {
    id?: number;
    full_name: string;
    email: string,
    phone: string,
    eventType: string,
    preferredDate: string,
    preferredTime: string,
    message: string,
}
export interface MailPayload {
  name: string;
  email: string;
  phone: string;
  eventType: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
  image: string;
  companyEmail: string;
  companyPhone: string;
  companyAddress: string;
}

interface contactInfo {
    id?: number
    AddressCard: string,
    CallUs: number,
    Email: string,

}

interface contactFloatingLabels {
    id?: number,
    visitUs: string,
    CallUs: string,
    EmailUs: string
}

interface formState {
    contactData: formPayload[],
    contactFloatingLabelsData: contactFloatingLabels | null,
    contactInfoData: contactInfo | null,
    status: "idle" | "loading" | "succeeded" | "failed"
    error: string | null
}

const initialState: formState = {
    contactData: [],
    contactFloatingLabelsData: null,
    contactInfoData: null,
    status: "idle",
    error: null,
}


export const addContactForm = createAsyncThunk(
    "contactForm",
    async (payload, { rejectWithValue }) => {
        try {
            const response = await axios.post('https://strapi.momentzevents.com.au/api/contactforms', payload)
            return response.data.data
        }
        catch (error: any) {
            return rejectWithValue("error in form sumbission api")

        }
    }

)


export const fetchContactInfo = createAsyncThunk<any, void>(
    "fetchContactInfo",
    async (_, { rejectWithValue }) => {
        try {
            const response = await axios.get(`https://strapi.momentzevents.com.au/api/contact-cards`)
            console.log("repsonse", response.data.data)
            return response.data.data
        }
        catch (error: any) {
            return rejectWithValue("error in fetching contact cards")

        }
    }

)


export const fetchContactFloatingLabels = createAsyncThunk(
    "fetchContactlabels",
    async (_, { rejectWithValue }) => {
        try {
            const response = await axios.get(`https://strapi.momentzevents.com.au/api/conatct-floating-labels`)
            console.log("repsonse", response.data.data)
            return response.data.data
        }
        catch (error: any) {
            return rejectWithValue("error in fetching contact labels")

        }
    }

)



export const generateMail = createAsyncThunk<any, MailPayload>(
    "send-Mails",
    async (payload:MailPayload, { rejectWithValue }) => {
        try {
            const response = await axios.post('https://strapi.momentzevents.com.au/api/email',payload)
            return response.data.data
        } catch (error: any) {

            return rejectWithValue("error in sending mail")
        }
    })


const contactFormSlice = createSlice({
    name: 'contactForm',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(addContactForm.pending, (state) => {
            state.status = 'loading',
                state.error = null
        })
        builder.addCase(addContactForm.fulfilled, (state, action) => {
            state.contactData = action.payload,
                state.error = null
        })
        builder.addCase(addContactForm.rejected, (state) => {
            state.status = "failed",
                state.error = "error in api calling"
        })
        builder.addCase(fetchContactInfo.pending, (state) => {
            state.status = 'loading',
                state.error = null
        })
        builder.addCase(fetchContactInfo.fulfilled, (state, action) => {
            state.contactInfoData = action.payload[0],
                state.error = null
        })
        builder.addCase(fetchContactInfo.rejected, (state) => {
            state.status = "failed",
                state.error = "error in api calling"
        })
        builder.addCase(fetchContactFloatingLabels.pending, (state) => {
            state.status = 'loading',
                state.error = null
        })
        builder.addCase(fetchContactFloatingLabels.fulfilled, (state, action) => {
            state.contactFloatingLabelsData = action.payload[0],
                state.error = null
        })
        builder.addCase(fetchContactFloatingLabels.rejected, (state) => {
            state.status = "failed",
                state.error = "error in api calling"
        })
        builder.addCase(generateMail.pending,(state)=>{
            state.status='loading'
            state.error=null
        })
        builder.addCase(generateMail.fulfilled, (state,action)=>{
            state.status='succeeded'
            state.error=null
        })
        builder.addCase(generateMail.rejected,(state)=>{
            state.status='failed',
            state.error='error in api calling'
        })
    }
})

export default contactFormSlice.reducer