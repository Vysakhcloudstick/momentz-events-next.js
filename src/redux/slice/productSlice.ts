import {createSlice, createAsyncThunk} from "@reduxjs/toolkit"
import axios from 'axios'


 interface product{
   id?:string,
  slug: string,
  title:string,
  review:string,
  rating:number,
  category:string,
  price:number,
  rentalDetail:string,
  availability:string,
  quantity:number,
  detailDescription:string,
  descriptionFeatures:string,
  description:string,
  RentalTerms:string,
  image:{
   id:number, url:string
  }
  imageThumbnail:{
    url:{id:number, url:string}[]
  },
  specifications:{
    id:number,
    Diameter:string,
    Height:string,
    Weight:string,
    Setup:string,
    Material:string
  }
}

interface hireHero{
  title:string,
   subtitle:string,
   heroImg:{
    url:string
   }
}

interface productFloatingCategories{
  id?:string,
  floatingCategory:string
}

interface productCategories{
  id?:number,
  productCategory:string
}

interface SEO {
  id: number;
  metaTitle: string;
  metaDescription: string | null;
  keywords: string | null;
}

interface HirePageData {
  heroSection?: {
    id: number;
    title: string;
    subtitle: string;
    Image?: { url: string };
    heroImg?: { url: string }; // Keep for safety
  };
  category?: { id: number; title: string }[];
  bottomCard?: { id: number; title: string; subtitle: string };
  seo?: SEO;
}

interface productState{
    productData:product[],
    data: HirePageData | null,
    status: "idle" | "loading" | "succeeded" | "failed"
    error:string|null
}

const initialState : productState={
  productData:[],
  data: null,
  status:"idle",
  error:null
}

export const fetchProductData= createAsyncThunk(
    "fetchProducts",
    async(_,{rejectWithValue})=>{
        try{
              const response = await axios.get('https://strapi.momentzevents.com.au/api/product-details?populate[image]=true&populate[imageThumbnail]=true&populate[seo][populate]=*&pagination[limit]=1000')
              return response.data.data
        }
        catch(error:any){
            console.log("Error in fetching productData",error)
            return  rejectWithValue("error in fetching productData")
        }
    }
)

export const fetchHirePage = createAsyncThunk(
  "products/fetchHirePage",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        "https://strapi.momentzevents.com.au/api/hire-page?populate[heroSection][populate]=*&populate[category]=*&populate[bottomCard]=true&populate[seo][populate]=*"
      );
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue("Error fetching hire page data");
    }
  }
);

const productSlice =createSlice({
name:'products',
initialState,
reducers:{},
extraReducers:(builder)=>{
   builder
   .addCase(fetchProductData.pending,(state)=>{
    state.status="loading",
    state.error=null
   })
   .addCase(fetchProductData.fulfilled,(state,action)=>{
    state.productData=action.payload,
    state.error=null
   })
   .addCase(fetchProductData.rejected,(state)=>{
    state.status="failed",
    state.error="error in api calling"
   })
   .addCase(fetchHirePage.pending, (state) => {
    state.status = "loading";
    state.error = null;
  })
  .addCase(fetchHirePage.fulfilled, (state, action) => {
    state.data = action.payload;
    state.error = null;
  })
  .addCase(fetchHirePage.rejected, (state, action) => {
    state.status = "failed";
    state.error = action.payload as string;
  });
}
})

export default productSlice.reducer