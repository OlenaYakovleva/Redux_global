import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./slices/counterslice";
import  usersReducer from "./slices/usersSlice";

export const store = configureStore({
    reducer: {
        counter: counterReducer,
        users: usersReducer
    },
});

//store is a global state, where all the slices are stored





//typization of store

export type RootStateApp = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;




