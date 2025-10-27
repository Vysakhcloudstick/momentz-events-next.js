import  contactFormSlice  from './slice/contactSlice';
import productSlice  from './slice/productSlice';
import {configureStore} from "@reduxjs/toolkit";
import  eventSlice  from './slice/eventSlice';
import  footerSlice  from './slice/footerSlice';
import  cartSlice  from './slice/CartSlice';
import logoSlice from './slice/logoSlice'



export const hireStore = configureStore({
    reducer:{
            product:productSlice,
            contactForm:contactFormSlice,
            event:eventSlice,
            footer:footerSlice,
            cart:cartSlice,
            logo:logoSlice,
    }
})


export type RootState = ReturnType<typeof hireStore.getState>;
export type AppDispatch = typeof hireStore.dispatch;