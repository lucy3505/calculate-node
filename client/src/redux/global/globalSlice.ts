import {
  Action,
  PayloadAction,
  createSlice,
  isPending,
  isFulfilled,
  isRejected,
  UnknownAction,
  AsyncThunk,
} from "@reduxjs/toolkit";
import { GLOBAL_LOADING } from "../../constants/global-constants";

type GenericAsyncThunk = AsyncThunk<unknown, unknown, any>;
type PendingAction = ReturnType<GenericAsyncThunk["pending"]>;
type RejectedAction = ReturnType<GenericAsyncThunk["rejected"]>;
type FulfilledAction = ReturnType<GenericAsyncThunk["fulfilled"]>;

function isPendingAction(action: UnknownAction): action is PendingAction {
  return (
    typeof action.type === "string" &&
    action.type.endsWith(`/${GLOBAL_LOADING}/pending`)
  );
}

function isRejectedAction(action: UnknownAction): action is RejectedAction {
  return (
    typeof action.type === "string" &&
    action.type.endsWith(`/${GLOBAL_LOADING}/rejected`)
  );
}

function isFulfilledAction(action: UnknownAction): action is FulfilledAction {
  return (
    typeof action.type === "string" &&
    action.type.endsWith(`/${GLOBAL_LOADING}/fulfilled`)
  );
}

type GlobalState = {
  globalLoading: boolean;
  globalError: string;
  partLoading: boolean;
};
const initialState: GlobalState = {
  globalLoading: false,
  globalError: "",
  partLoading: false,
};

export const globalSlice = createSlice({
  name: "global",
  initialState,
  reducers: {
    setGlobalLoading: (state, action) => {
      state.globalLoading = action.payload;
    },
    setGlobalError: (state, action) => {
      state.globalError = action.payload;
    },
    setPartLoading: (state, action) => {
      state.partLoading = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(isPendingAction, (state, action: any) => {
      state.globalLoading = true;
    });
    builder.addMatcher(isFulfilledAction, (state, action: any) => {
      state.globalLoading = false;
    });
    builder.addMatcher(isRejectedAction, (state, action: any) => {
      state.globalLoading = false;
    });
  },
});

// Action creators are generated for each case reducer function

export const { setGlobalLoading, setGlobalError, setPartLoading } =
  globalSlice.actions;

export default globalSlice.reducer;
