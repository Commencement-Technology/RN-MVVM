import { combineReducers, Reducer } from "redux";
import { configureStore } from "@reduxjs/toolkit";
import productReducer from './productSlice';
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";


const rootReducer: Reducer = combineReducers({
    productReducer
})
export const store = configureStore({
    reducer: {
        root: rootReducer,
    }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;