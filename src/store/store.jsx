import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slice/authSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
  },
});

export default store;


/* const store =configureStore({
     is ma multiple reducers banye gyy 
       reducer:{
  ye obj hy ye multiple reducer le ga ab humey reducer create karn HY  yr asy hi create nh hoty yr slice 
  sy hoty hy rk folder banye gy slices ky name sy
    } (
  jo data store syy ui per value magwaye gy use selector)
})
  
ye createasyncthunk ye method meri help kary ga api lany ma */ 