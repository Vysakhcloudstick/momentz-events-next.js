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

interface Badge {
    id: number;
    title: string;
}

interface HeaderSection {
    id: number;
    title: string;
    subtitle: string;
    badges: Badge[];
}

interface CardSection {
    id: number;
    title: string;
    subtitle: string;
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

interface ContactPage {
    id: number;
    headerSection: HeaderSection;
    CardsSection: CardSection[];
}

interface formState {
    contactData: formPayload[],
    contactPageData: ContactPage | null,
    seo: seo | null,
    status: "idle" | "loading" | "succeeded" | "failed",
    error: string | null
}

const initialState: formState = {
    contactData: [],
    contactPageData: null,
    seo: null,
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


export const fetchContactPage = createAsyncThunk<any, void>(
    "fetchContactPage",
    async (_, { rejectWithValue }) => {
        try {
            const response = await axios.get(
                `https://strapi.momentzevents.com.au/api/contact-page?populate[headerSection][populate]=*&populate[CardsSection][populate]=*`
            )
            return response.data.data
        }
        catch (error: any) {
            return rejectWithValue("error in fetching contact page")
        }
    }
)

export const fetchContactSeo = createAsyncThunk(
    "fetchContactSeo",
    async (_, { rejectWithValue }) => {
        try {
            const response = await axios.get('https://strapi.momentzevents.com.au/api/contact-page?populate=*')
            return response.data.data.seo
        }
        catch (error: any) {
            return rejectWithValue("error in fetching contact seo")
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
        builder.addCase(fetchContactPage.pending, (state) => {
            state.status = 'loading',
                state.error = null
        })
        builder.addCase(fetchContactPage.fulfilled, (state, action) => {
            state.contactPageData = action.payload,
                state.error = null
        })
        builder.addCase(fetchContactPage.rejected, (state) => {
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
        builder.addCase(fetchContactSeo.pending, (state) => {
            state.status = 'loading',
            state.error = null
        })
        builder.addCase(fetchContactSeo.fulfilled, (state, action) => {
            state.seo = action.payload,
            state.error = null
        })
        builder.addCase(fetchContactSeo.rejected, (state) => {
            state.status = 'failed',
            state.error = 'error in api call'
        })
    }
})

export default contactFormSlice.reducer