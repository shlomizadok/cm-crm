"use client";

import { configureStore, createSlice } from "@reduxjs/toolkit";
import { useDispatch, useSelector, TypedUseSelectorHook } from "react-redux";

const appSlice = createSlice({
  name: "app",
  initialState: {},
  reducers: {},
});

export const makeStore = () =>
  configureStore({
    reducer: {
      app: appSlice.reducer,
      // later: tasks: tasksReducer,
      // later: [crmApi.reducerPath]: crmApi.reducer,
    },
  });

export type AppStore = ReturnType<typeof makeStore>;
export type AppDispatch = AppStore["dispatch"];
export type RootState = ReturnType<AppStore["getState"]>;

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
