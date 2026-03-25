import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

// ─── Interfaces ───────────────────────────────────────────────────────────────

interface HeaderSection {
  title: string;
  subtitle: string;
}

interface Category {
  id: number;
  categoryTab?: string;
  title?: string;
}

interface SEO {
  id: number;
  metaTitle: string;
  metaDescription: string | null;
  keywords: string | null;
}

interface GalleryImage {
  id: number;
  title: string;
  category: string | { categoryTab?: string; title?: string };
  Image?: { url: string };
  image?: { url: string };
}

interface GalleryVideo {
  id: number;
  title: string;
  category: string | { categoryTab?: string; title?: string };
  views: string;
  duration: string;
  thumbnail?: { url: string };
  Thumbnail?: { url: string };
  video?: { url: string };
  Video?: { url: string };
}

interface GalleryPageData {
  headerSection: HeaderSection;
  category?: Category[];
  categories?: Category[];
  Images: GalleryImage[];
  videos: GalleryVideo[];
  seo?: SEO;
}

interface GalleryState {
  data: GalleryPageData | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

// ─── Thunk ────────────────────────────────────────────────────────────────────

export const fetchGalleryPage = createAsyncThunk(
  "gallery/fetchGalleryPage",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        "https://strapi.momentzevents.com.au/api/gallery-page?populate[headerSection][populate]=*&populate[category][populate]=*&populate[Images][populate]=*&populate[videos][populate]=*&populate[seo][populate]=*"
      );
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue("Error fetching gallery page data");
    }
  }
);

// ─── Initial State ────────────────────────────────────────────────────────────

const initialState: GalleryState = {
  data: null,
  status: "idle",
  error: null,
};

// ─── Slice ────────────────────────────────────────────────────────────────────

const gallerySlice = createSlice({
  name: "gallery",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchGalleryPage.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchGalleryPage.fulfilled, (state, action) => {
        state.data = action.payload;
        state.status = "succeeded";
        state.error = null;
      })
      .addCase(fetchGalleryPage.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      });
  },
});

export default gallerySlice.reducer;
