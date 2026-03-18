import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

interface bookedItem {
    id?: number,
    title: string,
    category: string,
    price: number,
    image: {
        id: number, url: string
    },
    quantity: number
    rentalDays: number
}


interface bookedItemState {
    bookedItemData: bookedItem[],
    status: "idle" | "loading" | "succeeded" | "failed"
    error: string | null

}


const initialState: bookedItemState = {
    bookedItemData: [],
    status: 'idle',
    error: null
}

export const addToCheckout = createAsyncThunk(
    "addToCheckout",
    async (payload: any, { rejectWithValue }) => {
        try {
            const response = await axios.post('https://strapi.momentzevents.com.au/api/book-nows', payload)
            return response.data.data
        }
        catch (error: any) {
            return rejectWithValue('error in booking an item!')
        }
    }
)

export const fetchBookNowData = createAsyncThunk(
    "fetchBook/data",
    async (_, { rejectWithValue }) => {
        try {
            const response = await axios.get('https://strapi.momentzevents.com.au/api/book-nows?populate[image]=true')
            return response.data.data
        }
        catch (error: any) {
            return rejectWithValue('error in fetching bookNow Data')
        }
    }
)



export const updateBookedItemQuantity = createAsyncThunk(
    "update/bookedItems",
    async ({ id, item }: { id: number, item: number }, { rejectWithValue }) => {
        try {
            const response = await axios.put(`https://strapi.momentzevents.com.au/api/book-nows/${id}`,
                {
                    data: {
                        quantity: item
                    }
                },)
            return response.data.data
        }
        catch (error: any) {
            return rejectWithValue('error in updating booked item quantity')
        }

    }
)

export const updateBookedItemDays = createAsyncThunk(
    "update/bookedRentalDays",
    async ({ id, item }: { id: number, item: number }, { rejectWithValue }) => {
        try {
            const response = await axios.put(`https://strapi.momentzevents.com.au/api/book-nows/${id}`,
                {
                    data: {
                        rentalDays: item
                    }
                },)
            return response.data.data
        }
        catch (error: any) {
            return rejectWithValue('error in updating booked item rentalDays')
        }

    }
)


export const removeBookedItem = createAsyncThunk(
    "delete/bookedItems",
    async ({ id }: { id: number }, { rejectWithValue }) => {
        try {
            console.log("id",id)
            const response = await axios.delete(`https://strapi.momentzevents.com.au/api/book-nows/${id}`)
            return response.data.data
        }
        catch (error: any) {
            return rejectWithValue("error in deleting booked item")
        }
    }
)

export const removeAllBookedItems = createAsyncThunk(
    "delete/allbookedItems",
   
    async (_, { rejectWithValue }) => {
        try {
             console.log("sasdasdasdasd")
            const response = await axios.delete(`https://strapi.momentzevents.com.au/api/book-nows/clear`)
            console.log('Bookings cleared successfully:', response.data.data);
            return response.data.data
        }
        catch (error: any) {
            return rejectWithValue("error in all deleting booked items")
        }
    }
)






const bookNowSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(addToCheckout.pending, (state) => {
                state.status = 'loading',
                    state.error = null
            })
            .addCase(addToCheckout.fulfilled, (state,) => {
                state.status = 'succeeded'
                state.error = null
            })
            .addCase(addToCheckout.rejected, (state) => {
                state.status = 'failed',
                    state.error = "error in api call"
            })
            .addCase(fetchBookNowData.pending, (state) => {
                state.status = 'loading',
                    state.error = null
            })
            .addCase(fetchBookNowData.fulfilled, (state, action) => {
                state.bookedItemData = action.payload
                state.error = null
            })
            .addCase(fetchBookNowData.rejected, (state) => {
                state.status = 'failed',
                    state.error = "error in api call"
            })
            .addCase(updateBookedItemQuantity.pending, (state) => {
                state.status = 'loading',
                    state.error = null
            })
            .addCase(updateBookedItemQuantity.fulfilled, (state, action) => {
                const updatedItem = action.payload;

                const existingItem = state.bookedItemData.find(item => item.id === updatedItem.id);

                if (existingItem) {
                    existingItem.quantity = updatedItem.quantity;
                }


                state.error = null;
                state.error = null
            })
            .addCase(updateBookedItemQuantity.rejected, (state) => {
                state.status = 'failed',
                    state.error = "error in api call"
            })
            .addCase(updateBookedItemDays.pending, (state) => {
                state.status = 'loading',
                    state.error = null
            })
            .addCase(updateBookedItemDays.fulfilled, (state, action) => {
                const updatedItem = action.payload;

                const existingItem = state.bookedItemData.find(item => item.id === updatedItem.id);

                if (existingItem) {
                    existingItem.rentalDays = updatedItem.rentalDays;
                }


                state.error = null;
                state.error = null
            })
            .addCase(updateBookedItemDays.rejected, (state) => {
                state.status = 'failed',
                    state.error = "error in api call"
            })
            .addCase(removeBookedItem.pending, (state) => {
                state.status = 'loading',
                    state.error = null
            })
            .addCase(removeBookedItem.fulfilled, (state, action) => {

                const { id } = action.payload;

                state.bookedItemData = state.bookedItemData.filter(item => item.id !== id);

                state.error = null;
            })
            .addCase(removeBookedItem.rejected, (state) => {
                state.status = 'failed',
                    state.error = "error in api call"
            })
            .addCase(removeAllBookedItems.pending, (state) => {
                state.status = 'loading',
                    state.error = null
            })
            .addCase(removeAllBookedItems.fulfilled, (state, action) => {
                state.bookedItemData = action.payload,
                    state.error = null

            })
            .addCase(removeAllBookedItems.rejected, (state) => {
                state.status = 'failed',
                    state.error = "error in api call"
            })
    }
})


export default bookNowSlice.reducer