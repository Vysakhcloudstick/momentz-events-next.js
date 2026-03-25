import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";


interface SocialIcon {
    id: number;
    link: string | null;
    icon: {
        url: string;
    };
}

interface QuickLink {
    id: number;
    title: string;
}

interface OurService {
    id: number;
    title: string;
}

interface GetInTouch {
    id: number;
    address: string;
    contactNumber: string;
    email: string;
}

interface BusinessHour {
    id: number;
    businessHour: string;
}

interface FooterData {
    id: number;
    copyRightUrl: string;
    footerDetail: {
        description: string;
        socialIcons: SocialIcon[];
    } | null;
    quickLinks: QuickLink[];
    ourServices: OurService[];
    getInTouch: GetInTouch | null;
    businessHour: BusinessHour | null;
}

interface footerState {
    footerData: FooterData | null;
    status: "idle" | "loading" | "succeeded" | "failed";
    error: string | null;
}



const initialState: footerState = {
    footerData: null,
    status: 'idle',
    error: null,
}


export const fetchFooterData = createAsyncThunk(
    "fetchFooterData",
    async (_, { rejectWithValue }) => {
        try {
            const response = await axios.get(`https://strapi.momentzevents.com.au/api/footer-section?populate[footerDetail][populate][socialIcons][populate]=*&populate[quickLinks][populate]=*&populate[ourServices][populate]=*&populate[getInTouch][populate]=*&populate[businessHour]=true`)
            return response.data.data
        }
        catch (error: any) {
            return rejectWithValue("error in fetching footer data")
        }
    }
)





const footerSlice = createSlice({
    name: "footer",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchFooterData.pending, (state) => {
            state.status = 'loading'
            state.error = null
        })
        builder.addCase(fetchFooterData.fulfilled, (state, action) => {
            state.footerData = action.payload
            state.status = 'succeeded'
            state.error = null
        })
        builder.addCase(fetchFooterData.rejected, (state, action) => {
            state.status = 'failed'
            state.error = action.payload as string
        })
    }
})

export default footerSlice.reducer