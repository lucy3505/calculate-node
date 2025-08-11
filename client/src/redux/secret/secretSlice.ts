import { PayloadAction, createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { GLOBAL_LOADING } from "../../constants/global-constants";
import { AppDispatch, RootState } from "../store";

import { useRequest } from "../../hooks/useRequest";
import { setPartLoading } from "../global/globalSlice";

export const createSchedule = createAsyncThunk<
  object,
  ISchedule,
  { dispatch: AppDispatch; state: RootState }
>(
  `/create/secret/${GLOBAL_LOADING}`,
  async (reqObj, { rejectWithValue, getState, dispatch }) => {
    const { currentUser } = getState().user;
    if (!currentUser) return rejectWithValue("No user found");
    //   const reqParams = reqObj ? new URLSearchParams(reqObj).toString() : "";
    const userId = currentUser._id;
    const request = useRequest(dispatch);
    dispatch(setPartLoading(true));
    const data = await request(`/api/secret/create`, {
      method: "POST",
      body: JSON.stringify(reqObj),
    });
    dispatch(setPartLoading(false));
    if (data.success === false) {
      return rejectWithValue(data.message);
    }

    return data;
  }
);

export type ISchedule = {
  scheduleTime?: string;
  duration?: string;
  come?: string;
  tool?: string;
  sm?: string;
  sOrm?: string;
  supplement?: string;
};
export interface ISecret {
  userId?: string;
  schedules: Array<ISchedule>;
  error: boolean;
  loading: boolean;
}

const initialState: ISecret = {
  schedules: [],
  error: false,
  loading: false,
};

export const secretSlice = createSlice({
  name: "secret",
  initialState,
  reducers: {
    // savePassword: (state, action) => {
    //   state.password = action.payload;
    // },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createSchedule.pending, (state) => {
        state.loading = true;
      })
      .addCase(createSchedule.fulfilled, (state, action) => {
        state.loading = false;
        state.error = false;
        state.schedules.push(action.payload);
      })
      .addCase(createSchedule.rejected, (state, action) => {
        state.loading = false;
        state.error = true;
      });
  },
});

// Action creators are generated for each case reducer function
export const {} = secretSlice.actions;

export default secretSlice.reducer;
