import {createSlice, createAsyncThunk} from "@reduxjs/toolkit"
import axios from 'axios'


 interface product{
   id?:string,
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

interface productFloatingCategories{
  id?:string,
  floatingCategory:string
}


interface productCategories{
  id?:number,
  productCategory:string
}



interface productState{
    productData:product[],
    floatingCategoryData:productFloatingCategories[],
    productCategoryData:productCategories[],
    status: "idle" | "loading" | "succeeded" | "failed"
    error:string|null
}

const initialState : productState={
  productData:[],
  floatingCategoryData:[],
  productCategoryData:[],
  status:"idle",
  error:null
}

export const fetchProductData= createAsyncThunk(
    "fetchProducts",
    async(_,{rejectWithValue})=>{
        try{
              const response = await axios.get('https://stapi.abhilashca.site/api/product-details?populate[image]=true&populate[imageThumbnail]=true&populate[specifications]=true&pagination[limit]=1000')
              return response.data.data
        }
        catch(error:any){
            console.log("Error in fetching productData",error)

            return  rejectWithValue("error in fetching productData")

        }
    }
)
export const fetchFloatingCategories= createAsyncThunk(
    "fetchFloatingcategory",
    async(_,{rejectWithValue})=>{
        try{
              const response = await axios.get('https://stapi.abhilashca.site/api/floating-categories')
              return response.data.data
        }
        catch(error:any){
            return  rejectWithValue("error in fetching floating categories")

        }
    }
)


export const fetchProductCategories = createAsyncThunk(
  "fetchProductCategory",
  async(_,{rejectWithValue})=>{
    try{
      const response = await axios.get('https://stapi.abhilashca.site/api/product-catgeories')
      return response.data.data
    }
    catch(error:any){
      return rejectWithValue('error in fetching product categories')
    }
  }
)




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
    .addCase(fetchFloatingCategories.pending,(state)=>{
    state.status="loading",
    state.error=null
   })
   .addCase(fetchFloatingCategories.fulfilled,(state,action)=>{
    state.floatingCategoryData=action.payload,
    state.error=null
   })
   .addCase(fetchFloatingCategories.rejected,(state)=>{
    state.status="failed",
    state.error="error in api calling"
   })
   .addCase(fetchProductCategories.pending,(state)=>{
    state.status="loading",
    state.error=null
   })
   .addCase(fetchProductCategories.fulfilled,(state,action)=>{
    state.productCategoryData=action.payload,
    state.error=null
   })
   .addCase(fetchProductCategories.rejected,(state)=>{
    state.status="failed",
    state.error="error in api calling"
   })
 
   
}

})

export default productSlice.reducer