import { configureStore, combineReducers } from "@reduxjs/toolkit";
import userReducer from "./user/userSlice.js";
import themeReducer from "./theme/themeSlice.js";
import { persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";
import persistStore from "redux-persist/es/persistStore";
import secretSlice from "./secret/secretSlice.js";
import { useDispatch, useSelector } from "react-redux";
import globalSlice from "./global/globalSlice.js";
import imageSlice from "./image/imageSlice.js";
import postSlice from "./posts/postSlice.js";
import commentSlice from "./comment/commentSlice.js";

const rootReducer = combineReducers({
  user: userReducer,
  theme: themeReducer,
  // secret: secretSlice,
  global: globalSlice,
  image: imageSlice,
  post: postSlice,
  comment: commentSlice,
  secret: secretSlice,
});

const persistConfig = {
  key: "root",
  version: 1,
  storage,
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector = useSelector.withTypes<RootState>();
