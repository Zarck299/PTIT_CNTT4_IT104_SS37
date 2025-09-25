import {configureStore} from "@reduxjs/toolkit"
import student_slice from "./slice/studentSlice"
export const store = configureStore({
    reducer:{
        students: student_slice
    }
})
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;