import  contactFormSlice  from './slice/contactSlice';
import productSlice  from './slice/productSlice';
import {configureStore} from "@reduxjs/toolkit";
import gallerySlice from './slice/gallerySlice';
import  footerSlice  from './slice/footerSlice';
import  cartSlice  from './slice/CartSlice';
import logoSlice from './slice/logoSlice';
import orderSuccessSlice from './slice/orderSuccessSlice'
import bookNowSlice from './slice/bookNowSlice'
import serviceSlice from './slice/serviceSlice'
import landingSlice from './slice/landingSlice'
import blogSlice from './slice/blogSlice'




export const hireStore = configureStore({
    reducer:{
            product:productSlice,
            contactForm:contactFormSlice,
            gallery: gallerySlice,
            footer:footerSlice,
            cart:cartSlice,
            logo:logoSlice,
            order:orderSuccessSlice,
            book:bookNowSlice,
            service:serviceSlice,
            landing:landingSlice,
            blog:blogSlice,
    }
})


export type RootState = ReturnType<typeof hireStore.getState>;
export type AppDispatch = typeof hireStore.dispatch;