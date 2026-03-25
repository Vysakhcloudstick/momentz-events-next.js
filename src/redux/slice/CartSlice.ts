import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";


interface cart {
    id?: number,
    title: string,
    category: string,
    price: number,
    image: {
       id:number, url: string
    },
    quantity: number
    rentalDays: number,
    cartId:string,
}


interface orderSummary {
    id?: number,
    Subtotal: number,
    Total: number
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


interface cartState {
    cartData: cart[],
    orderSummaryData: orderSummary | null,
    seo:seo | null,
    status: "idle" | "loading" | "succeeded" | "failed"
    error: string | null

}



const initialState: cartState = {
    cartData: [],
    orderSummaryData: null,
    seo:null,
    status: 'idle',
    error: null
}


export const addToCart = createAsyncThunk(
    "addToCart",
    async (payload: any, { rejectWithValue }) => {
        try {
            const response = await axios.post('https://strapi.momentzevents.com.au/api/cart-datas', payload)
            return response.data.data
        }
        catch (error: any) {
            return rejectWithValue('error in adding items to cart!')
        }
    }
)


export const fetchCartItems = createAsyncThunk(
    "fetchCartItems",
    async ({cartId}:{cartId:string}, { rejectWithValue }) => {
        try {
            const response = await axios.get(`https://strapi.momentzevents.com.au/api/cart-datas?filters[cartId][\$eq]=${cartId}&populate=*`)
            return response.data.data
        }
        catch (error: any) {
            return rejectWithValue('error in fetching items to cart!')
        }
    }
)


export const fetchCartSeo = createAsyncThunk(
    "fetch/cart-seo", async(_,{rejectWithValue})=>{
        try {
            const response = await axios.get(`https://strapi.momentzevents.com.au/api/cart-page?populate=*`)
            return response.data.data.seo;
        } catch (error: any) {
            return rejectWithValue("Error fetching cart SEO");
        }
    }
)

// export const addOrderSummary = createAsyncThunk(
//     "addOrderSummary",
//     async (payload: any, { rejectWithValue }) => {
//         try {
//             const response = await axios.post('https://strapi.momentzevents.com.au/api/order-summaries', payload)
//             return response.data.data
//         }
//         catch (error: any) {
//             return rejectWithValue('error in adding orderSummary!')
//         }
//     }
// )

// export const fetchOrderSummary = createAsyncThunk(
//     "fetchOrderSummary",
//     async (_, { rejectWithValue }) => {
//         try {
//             const response = await axios.get('https://strapi.momentzevents.com.au/api/order-summaries')
//             return response.data.data
//         }
//         catch (error: any) {
//             return rejectWithValue('error in fetching order summary')
//         }
//     }
// )


export const updateCartItemQuantity = createAsyncThunk(
    "cart/updateQuantity",
    async (
        { id, item }: { id: number; item: number },
        { rejectWithValue }
    ) => {
        try {
            const response = await axios.put(
                `https://strapi.momentzevents.com.au/api/cart-datas/${id}`,
                {
                    data: { quantity: item }
                },

            );

            return response.data.data;
        } catch (error: any) {
            console.error("Update Quantity Error:", error.response?.data || error);
            return rejectWithValue("Error in updating quantity");
        }
    }
);


export const updateCartItemRentalDays = createAsyncThunk(
    "update/cartItemsrentalDays",
    async ({ id, day }: { id: number; day: number }, { rejectWithValue }) => {
        try {
            const response = await axios.put(`https://strapi.momentzevents.com.au/api/cart-datas/${id}`, {
                data: { rentalDays: day }
            })
            return response.data.data
        }
        catch (error: any) {
            return rejectWithValue('error in updating rental Days')
        }
    }
)

export const removeCartItem = createAsyncThunk(
    "remove/cartItem",
    async ({ id }: { id: number}, { rejectWithValue }) => {
        try {
            console.log("id",id)
            const response = await axios.delete(`https://strapi.momentzevents.com.au/api/cart-datas/${id}`)
            return response.data.data
        }
        catch (error: any) {
            return rejectWithValue('error in removing cart items')
        }
    }
)


export const removeAllCartItems =createAsyncThunk(
    "removeAllItems",
    async(_,{rejectWithValue})=>{
  try{
    const resposne = await axios.delete(`https://strapi.momentzevents.com.au/api/cart-data/deleteAll`)
    return resposne.data.data
  }
  catch(error:any){
 return rejectWithValue('error in removing all cart items')

  }
    }
)







const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(addToCart.pending, (state) => {
                state.status = 'loading',
                    state.error = null
            })
            .addCase(addToCart.fulfilled, (state, action) => {
               state.status='succeeded'
                state.error = null
            })
            .addCase(addToCart.rejected, (state) => {
                state.status = 'failed',
                    state.error = "error in api call"
            })
            .addCase(fetchCartItems.pending, (state) => {
                state.status = 'loading',
                    state.error = null
            })
            .addCase(fetchCartItems.fulfilled, (state, action) => {
                state.cartData = action.payload,
                    state.error = null

            })
            .addCase(fetchCartItems.rejected, (state) => {
                state.status = 'failed',
                    state.error = "error in api call"
            })
            // .addCase(addOrderSummary.pending, (state) => {
            //     state.status = 'loading',
            //         state.error = null
            // })
            // .addCase(addOrderSummary.fulfilled, (state, action) => {
            //     state.orderSummaryData = action.payload,
            //         state.error = null

            // })
            // .addCase(addOrderSummary.rejected, (state) => {
            //     state.status = 'failed',
            //         state.error = "error in api call"
            // })
            .addCase(updateCartItemQuantity.pending, (state) => {
                state.status = 'loading',
                    state.error = null
            })
            .addCase(updateCartItemQuantity.fulfilled, (state, action) => {
                const updatedItem = action.payload;

                const existingItem = state.cartData.find(item => item.id === updatedItem.id);

                if (existingItem) {
                    existingItem.quantity = updatedItem.quantity;
                }


                state.error = null;
            })
            .addCase(updateCartItemQuantity.rejected, (state) => {
                state.status = 'failed',
                    state.error = "error in api call"
            })
            // .addCase(fetchOrderSummary.pending, (state) => {
            //     state.status = 'loading',
            //         state.error = null
            // })
            // .addCase(fetchOrderSummary.fulfilled, (state, action) => {
            //     state.orderSummaryData = action.payload,
            //         state.error = null

            // })
            // .addCase(fetchOrderSummary.rejected, (state) => {
            //     state.status = 'failed',
            //         state.error = "error in api call"
            // })
            .addCase(updateCartItemRentalDays.pending, (state) => {
                state.status = 'loading',
                    state.error = null
            })
            .addCase(updateCartItemRentalDays.fulfilled, (state, action) => {
                const updatedItem = action.payload;

                const existingItem = state.cartData.find(item => item.id === updatedItem.id);

                if (existingItem) {
                    existingItem.rentalDays = updatedItem.rentalDays;
                }


                state.error = null;
            })
            .addCase(updateCartItemRentalDays.rejected, (state) => {
                state.status = 'failed',
                    state.error = "error in api call"
            })
            .addCase(removeCartItem.pending, (state) => {
                state.status = 'loading',
                    state.error = null
            })
            .addCase(removeCartItem.fulfilled, (state, action) => {
                
                const { id } = action.payload;

                state.cartData = state.cartData.filter(item => item.id !== id);

                state.error = null;
            })
            .addCase(removeCartItem.rejected, (state) => {
                state.status = 'failed',
                    state.error = "error in api call"
            })
            .addCase(removeAllCartItems.pending, (state) => {
                state.status = 'loading',
                    state.error = null
            })
            .addCase(removeAllCartItems.fulfilled, (state) => {
                state.cartData = [],
                    state.error = null

            })
            .addCase(removeAllCartItems.rejected, (state) => {
                state.status = 'failed',
                    state.error = "error in api call"
            })
            .addCase(fetchCartSeo.pending, (state) => {
                state.status = 'loading',
                    state.error = null
            })
            .addCase(fetchCartSeo.fulfilled, (state, action) => {
                state.seo = action.payload,
                    state.error = null
            })
            .addCase(fetchCartSeo.rejected, (state) => {
                state.status = 'failed',
                    state.error = "error in api call"
            })
            
    }
})


export default cartSlice.reducer