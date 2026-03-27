import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface bookedItem {
    id: number,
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

const getInitialState = (): bookedItem[] => {
    if (typeof window !== 'undefined') {
        const saved = localStorage.getItem('booked_now_items');
        return saved ? JSON.parse(saved) : [];
    }
    return [];
}

const initialState: bookedItemState = {
    bookedItemData: getInitialState(),
    status: 'idle',
    error: null
}

const bookNowSlice = createSlice({
    name: "booknow",
    initialState,
    reducers: {
        addToCheckout: (state, action: PayloadAction<bookedItem>) => {
            const newItem = action.payload;
            // Check if item already exists by title (since IDs from Strapi might vary or be missing in local state)
            const existingIndex = state.bookedItemData.findIndex(item => item.title === newItem.title);
            
            if (existingIndex !== -1) {
                state.bookedItemData[existingIndex].quantity += newItem.quantity;
            } else {
                // Ensure unique ID if not provided
                if (!newItem.id) newItem.id = Date.now();
                state.bookedItemData.push(newItem);
            }
            
            if (typeof window !== 'undefined') {
                localStorage.setItem('booked_now_items', JSON.stringify(state.bookedItemData));
            }
        },
        fetchBookNowData: (state) => {
            if (typeof window !== 'undefined') {
                const saved = localStorage.getItem('booked_now_items');
                state.bookedItemData = saved ? JSON.parse(saved) : [];
            }
        },
        updateBookedItemQuantity: (state, action: PayloadAction<{ id: number, item: number }>) => {
            const { id, item: quantity } = action.payload;
            const existingItem = state.bookedItemData.find(item => item.id === id);
            if (existingItem) {
                existingItem.quantity = Math.max(1, quantity);
            }
            if (typeof window !== 'undefined') {
                localStorage.setItem('booked_now_items', JSON.stringify(state.bookedItemData));
            }
        },
        updateBookedItemDays: (state, action: PayloadAction<{ id: number, item: number }>) => {
            const { id, item: days } = action.payload;
            const existingItem = state.bookedItemData.find(item => item.id === id);
            if (existingItem) {
                existingItem.rentalDays = Math.max(1, days);
            }
            if (typeof window !== 'undefined') {
                localStorage.setItem('booked_now_items', JSON.stringify(state.bookedItemData));
            }
        },
        removeBookedItem: (state, action: PayloadAction<{ id: number }>) => {
            const { id } = action.payload;
            state.bookedItemData = state.bookedItemData.filter(item => item.id !== id);
            if (typeof window !== 'undefined') {
                localStorage.setItem('booked_now_items', JSON.stringify(state.bookedItemData));
            }
        },
        removeAllBookedItems: (state) => {
            state.bookedItemData = [];
            if (typeof window !== 'undefined') {
                localStorage.removeItem('booked_now_items');
            }
        }
    }
});

export const { 
    addToCheckout, 
    fetchBookNowData, 
    updateBookedItemQuantity, 
    updateBookedItemDays, 
    removeBookedItem, 
    removeAllBookedItems 
} = bookNowSlice.actions;

export default bookNowSlice.reducer;