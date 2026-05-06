import {configureStore} from "@reduxjs/toolkit";
import token from "../features/token/tokenSlice";
import {accountApi} from "../features/api/accountApi.ts";

export const store = configureStore({
    reducer: {
        token,
        [accountApi.reducerPath]: accountApi.reducer,
    },
    preloadedState: JSON.parse(localStorage.getItem('state') || '{}') as {token: string},
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(accountApi.middleware),
});
store.subscribe(() => localStorage.setItem('state', JSON.stringify(store.getState())));
// pri kajdom dispat4e(izmenenii state) mi sohranyaem state v local storage

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch