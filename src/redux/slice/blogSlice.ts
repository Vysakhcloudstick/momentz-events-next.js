import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

interface SEO {
    id: number;
    metaTitle: string;
    metaDescription: string | null;
    keywords: string | null;
}

interface BlogPageData {
    heroSection?: {
        id: number;
        title: string;
        subtitle: string;
        Image?: { url: string };
    };
    seo?: SEO;
}

export interface Blog {
    id: number;
    documentId: string;
    title: string;
    date: string;
    content: string;
    author?: string;
    category?: string;
    mainImage?: { url: string };
    blogContent?: { id: number; title: string; description: string }[];
    seo?: SEO;
}

interface BlogState {
    blogData: BlogPageData | null;
    blogsData: Blog[];
    status: "idle" | "loading" | "succeeded" | "failed";
    error: string | null;
}

const initialState: BlogState = {
    blogData: null,
    blogsData: [],
    status: "idle",
    error: null
};

export const fetchBlogPageData = createAsyncThunk(
    "fetch/blog-page-data",
    async (_, { rejectWithValue }) => {
        try {
            const response = await axios.get(`https://strapi.momentzevents.com.au/api/blog-page?populate[heroSection][populate][Image]=true&populate[seo]=true`);
            return response.data.data;
        } catch (error: any) {
            return rejectWithValue("error in fetching blog page data");
        }
    }
);

export const fetchBlogsData = createAsyncThunk(
    "fetch/blogs-data",
    async (_, { rejectWithValue }) => {
        try {
            const response = await axios.get(`https://strapi.momentzevents.com.au/api/blogs?populate[0]=mainImage&populate[1]=seo&populate[2]=blogContent.image`);
            return response.data.data;
        } catch (error: any) {
            return rejectWithValue("error in fetching blogs data");
        }
    }
);

const blogSlice = createSlice({
    name: "blogData",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchBlogPageData.pending, (state) => {
                state.status = "loading";
                state.error = null;
            })
            .addCase(fetchBlogPageData.fulfilled, (state, action) => {
                state.blogData = action.payload;
                state.error = null;
            })
            .addCase(fetchBlogPageData.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload as string;
            })
            .addCase(fetchBlogsData.pending, (state) => {
                state.status = "loading";
                state.error = null;
            })
            .addCase(fetchBlogsData.fulfilled, (state, action) => {
                state.blogsData = action.payload;
                state.error = null;
            })
            .addCase(fetchBlogsData.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload as string;
            });
    }
});

export default blogSlice.reducer;
