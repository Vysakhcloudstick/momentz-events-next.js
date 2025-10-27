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

interface contactInfo {
    id?: number
    AddressCard: string,
    CallUs: number,
    Email: string,

}

interface formState {
    contactData: formPayload[],
    contactInfoData: contactInfo | null,
    status: "idle" | "loading" | "succeeded" | "failed"
    error: string | null
}

const initialState: formState = {
    contactData: [],
    contactInfoData: null,
    status: "idle",
    error: null,
}


export const addContactForm = createAsyncThunk(
    "contactForm",
    async (payload, { rejectWithValue }) => {
        try {
            const response = await axios.post('http://localhost:1337/api/contactforms', payload)
            return response.data.data
        }
        catch (error: any) {
            return rejectWithValue("error in form sumbission api")

        }
    }

)


export const fetchContactInfo = createAsyncThunk(
    "fetchContactInfo",
    async (_, { rejectWithValue }) => {
        try {
            const response = await axios.get(`http://localhost:1337/api/contact-cards`)
            console.log("repsonse",response.data.data)
            return response.data.data
        }
        catch (error: any) {
            return rejectWithValue("error in fetching contact cards")

        }
    }

)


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
    }
})

export default contactFormSlice.reducer