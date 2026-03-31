import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

// ─── Interfaces ───────────────────────────────────────────────────────────────

interface ServicePageData {
  heroSection: {
    title: string;
    subtitle: string;
    video: { url: string };
  };
  sliderSection: {
    title: string;
    subtitle: string;
    sliderCards: {
      id: number;
      title: string;
      Image: { url: string };
    }[];
  };
  CardsSection: {
    title: string;
    subtitle: string;
    cards: { id: number; title: string; subtitle: string }[];
    appointment: {
      category: string;
      title: string;
      description: string;
      Images: { id: number; url: string }[];
    } | null;
    aboutUs: { description: string } | null;
    footerBanner: { title: string; image: { url: string } } | null;
    ServicePageVideo: { url: string } | null;
    excellenceSection: {
      title: string;
      subtitle: string;
      excellenceCards: { id: number; title: string; image: { url: string } }[];
    } | null;
    FAQ: {
      id: number;
      question: string;
      Answer: string;
    }[] | null;
  };
  seo: {
    id: number;
    metaTitle: string;
    metaDescription: string | null;
    keywords: string | null;
  } | null;
}

interface ServiceState {
  data: ServicePageData | null;
  seo: ServicePageData["seo"] | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

// ─── Thunk ────────────────────────────────────────────────────────────────────

export const fetchServicePage = createAsyncThunk(
  "service/fetchServicePage",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        "https://strapi.momentzevents.com.au/api/services-page?populate[heroSection][populate]=*&populate[sliderSection][populate][sliderCards][populate]=*&populate[CardsSection][populate][cards][populate]=*&populate[CardsSection][populate][appointment][populate]=*&populate[CardsSection][populate][aboutUs][populate]=*&populate[CardsSection][populate][footerBanner][populate]=*&populate[CardsSection][populate][ServicePageVideo]=true&populate[CardsSection][populate][excellenceSection][populate][excellenceCards][populate]=*&populate[CardsSection][populate][FAQ][populate]=*&populate[seo][populate]=*"
      );
      return response.data.data;
    } catch {
      return rejectWithValue("Error fetching service page data");
    }
  }
);

export const fetchServiceSeo = createAsyncThunk(
  "service/fetchServiceSeo",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        "https://strapi.momentzevents.com.au/api/services-page?populate=*"
      );
      return response.data.data.seo;
    } catch {
      return rejectWithValue("Error fetching service SEO data");
    }
  }
);

// ─── Initial State ────────────────────────────────────────────────────────────

const initialState: ServiceState = {
  data: null,
  seo: null,
  status: "idle",
  error: null,
};

// ─── Slice ────────────────────────────────────────────────────────────────────

const serviceSlice = createSlice({
  name: "service",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchServicePage.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchServicePage.fulfilled, (state, action) => {
        state.data = action.payload;
        state.status = "succeeded";
        state.error = null;
      })
      .addCase(fetchServicePage.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      })
      .addCase(fetchServiceSeo.fulfilled, (state, action) => {
        state.seo = action.payload;
      });
  },
});

export default serviceSlice.reducer;