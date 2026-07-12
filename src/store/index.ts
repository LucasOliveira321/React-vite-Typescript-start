import { configureStore } from "@reduxjs/toolkit";

import globalReducer from "./reducers/globalReducer";

export const store = configureStore({
    reducer:{
        // userReducer,
        globalReducer
    }
});

export type RootState = ReturnType<typeof store.getState>;