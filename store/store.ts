import { configureStore } from "@reduxjs/toolkit";
import {applicationsSlice} from "./slices/applicationsSlice"
import {applicationsApi} from "./api/applicationsApi"

export const store = configureStore({
  reducer: {
    [applicationsApi.reducerPath]: applicationsApi.reducer,
    applications: applicationsSlice
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(applicationsApi.middleware)
})