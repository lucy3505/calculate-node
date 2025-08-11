import { PayloadAction, createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { GLOBAL_LOADING } from "../../constants/global-constants";
import { AppDispatch, RootState } from "../store";
import { IFormData } from "../../pages/signIn";
import { GoogleAuthProvider, signInWithPopup, getAuth } from "firebase/auth";
import { app } from "../../firebase";
import { ISignUpForm } from "../../pages/signUp";
import { useRequest } from "../../hooks/useRequest";

export const postSignIn = createAsyncThunk<
  IUserRes | null,
  object,
  { dispatch: AppDispatch; state: RootState }
>(
  `/post/signIn/${GLOBAL_LOADING}`,
  async (formData: IFormData, { rejectWithValue, dispatch }) => {
    const request = useRequest(dispatch);
    const data = await request("/api/auth/signin ", {
      method: "POST",

      body: JSON.stringify(formData),
    });

    if (data.success === false) {
      return rejectWithValue(data.message);
    }

    return data;
  }
);

type IDeleteUser = string | null;
export const deleteUser = createAsyncThunk<
  IUserRes | null,
  IDeleteUser,
  { dispatch: AppDispatch; state: RootState }
>(
  `/delete/user/${GLOBAL_LOADING}`,
  async (userId, { rejectWithValue, getState, dispatch }) => {
    const { currentUser } = getState().user;
    if (!currentUser) return rejectWithValue("No user found");
    if (!userId) {
      userId = (currentUser as IUserRes)._id;
    }

    const request = useRequest(dispatch);
    const data = await request(`/api/user/deleteUser/${userId}`, {
      method: "DELETE",
    });

    if (data.success === false) {
      return rejectWithValue(data.message);
    }
    if (currentUser?.isAdmin) {
      return { _id: userId };
    } else {
      return data;
    }

    // return data;
  }
);

export const getUser = createAsyncThunk<
  IUserRes | null,
  { userId: string },
  { dispatch: AppDispatch; state: RootState }
>(
  `/get/user/${GLOBAL_LOADING}`,
  async (req, { rejectWithValue, getState, dispatch }) => {
    const { userId } = req;

    if (!userId) {
      return rejectWithValue("No user found");
    }

    const request = useRequest(dispatch);
    const data = await request(`/api/user/${userId}`);

    if (data.success === false) {
      return rejectWithValue(data.message);
    }

    return data;
  }
);

export interface IUpdateUser {
  username?: string;
  email?: string;
  password?: string;
  profilePicture?: string | null;
}
export const putUpdateUser = createAsyncThunk<
  IUserRes | null,
  IUpdateUser,
  { dispatch: AppDispatch; state: RootState }
>(
  `/put/update/user/${GLOBAL_LOADING}`,
  async (formData: IFormData, { rejectWithValue, getState, dispatch }) => {
    const { currentUser } = getState().user;
    if (!currentUser) return rejectWithValue("No user found");

    const userId = (currentUser as IUserRes)._id;
    const request = useRequest(dispatch);
    const data = await request(`/api/user/update/${userId}`, {
      method: "PUT",
      body: JSON.stringify(formData),
    });

    if (data.success === false) {
      return rejectWithValue(data.message);
    }

    dispatch(updateSuccess());

    return data;
  }
);

export const postSignUp = createAsyncThunk<
  IUserRes | null,
  ISignUpForm | null,
  { get: AppDispatch; state: RootState }
>(
  `/post/signup/${GLOBAL_LOADING}`,
  async (formData: ISignUpForm, { rejectWithValue, dispatch }) => {
    const request = useRequest(dispatch);
    const data = await request("/api/auth/signup ", {
      method: "POST",
      body: JSON.stringify(formData),
    });

    if (data.success === false) {
      return rejectWithValue(data.message);
    }

    return data;
  }
);

export const postSignOut = createAsyncThunk<
  string | null,
  null,
  { get: AppDispatch; state: RootState }
>(
  `/post/signOut/${GLOBAL_LOADING}`,
  async (_, { rejectWithValue, dispatch }) => {
    const request = useRequest(dispatch);
    const data = await request("/api/user/signOut ", {
      method: "POST",
    });

    if (data.success === false) {
      return rejectWithValue(data.message);
    }

    return data;
  }
);

export const getGoogleSignIn = createAsyncThunk<
  any,
  object,
  { dispatch: AppDispatch; state: RootState }
>(
  `/post/signInWithGoogle/${GLOBAL_LOADING}`,
  async (_, { rejectWithValue, dispatch }) => {
    const auth = getAuth(app);
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });

    const resultsFromGoogle = await signInWithPopup(auth, provider);
    console.log(resultsFromGoogle);
    const request = useRequest(dispatch);
    const data = await request("/api/auth/google", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: resultsFromGoogle.user.displayName,
        email: resultsFromGoogle.user.email,
        googlePhotoUrl: resultsFromGoogle.user.photoURL,
      }),
    });

    return data;
  }
);

type IgetUsersParams = {
  startIndex?: string;
  limit?: string;
  sort?: string;
} | null;

export const getUsers = createAsyncThunk<
  IGetUserRes,
  IgetUsersParams,
  { dispatch: AppDispatch; state: RootState }
>(
  `/get/user/getUsers/${GLOBAL_LOADING}`,
  async (reqObj, { rejectWithValue, getState, dispatch }) => {
    const { currentUser } = getState().user;
    if (!currentUser) return rejectWithValue("No user found");
    const reqParams = reqObj ? new URLSearchParams(reqObj).toString() : "";
    const userId = currentUser._id;
    const request = useRequest(dispatch);
    const data = await request(`/api/user/getUsers?${reqParams}`);

    if (data.success === false) {
      return rejectWithValue(data.message);
    }

    return data;
  }
);

export type IUserRes = {
  _id: string;
  username: string;
  email: string;
  profilePicture?: string;
  isAdmin: boolean;
  updatedAt: string;
  createAt: string;
};

type IGetUserRes = {
  users: IUserRes[];
  lastMonthUsers: number;
  totalUsers: number;
};

interface UserState {
  loading: boolean;
  error: string | null;
  currentUser: IUserRes | null;
  signUpSuccess: boolean;
  updateUserSuccess: string;
  updateUserError: string;
  showMore: boolean;
  usersInfo: IGetUserRes;
  user: IUserRes | null;
}

const initialState: UserState = {
  loading: false,
  error: null,
  currentUser: null,
  signUpSuccess: false,
  updateUserSuccess: "",
  updateUserError: "",
  showMore: false,
  usersInfo: { users: [], lastMonthUsers: 0, totalUsers: 0 },
  user: null,
};

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    signInStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    updateStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    signInSuccess: (state, action) => {
      console.log("action::::", action);
      state.currentUser = action.payload;
      state.loading = false;
      state.error = null;
    },
    updateSuccess: (state) => {
      console.log("action::::");

      // state.currentUser = action.payload;
      // state.loading = false;
      // state.error = null;
    },
    signInFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    updateFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    setUpdateUserError: (state, action) => {
      state.updateUserError = action.payload;
    },
    clearUserState: (state: UserState) => initialState,
    clearSignUpState: (state: UserState) => {
      state.loading = false;
      state.error = null;
      state.signUpSuccess = false;
    },
    clearUpdateUserState: (state: UserState) => {
      // state = Object.assign({}, initialState);

      state.loading = false;

      state.updateUserSuccess = "";
      state.updateUserError = "";
    },
    clearUserInfo: (state: UserState) => {
      state.usersInfo = { users: [], lastMonthUsers: 0, totalUsers: 0 };
    },
  },
  extraReducers: (builder) => {
    builder.addCase(
      postSignIn.pending,
      (state: UserState, action: PayloadAction) => {
        state.loading = true;
      }
    );
    builder.addCase(
      postSignIn.fulfilled,
      (state: UserState, action: PayloadAction<any>) => {
        state.currentUser = action.payload;
        state.loading = false;
        state.error = null;
      }
    );
    builder.addCase(
      postSignIn.rejected,
      (state: UserState, action: PayloadAction<any>) => {
        state.loading = false;
        state.error = action.payload;
      }
    );
    builder.addCase(
      putUpdateUser.pending,
      (state: UserState, action: PayloadAction) => {
        state.loading = true;
      }
    );
    builder.addCase(
      putUpdateUser.fulfilled,
      (state: UserState, action: PayloadAction<any>) => {
        state.currentUser = action.payload;
        state.loading = false;
        state.error = null;
        state.updateUserSuccess = "User's profile update success";
      }
    );
    builder.addCase(
      putUpdateUser.rejected,
      (state: UserState, action: PayloadAction<any>) => {
        state.loading = false;
        state.updateUserError = action.payload;
      }
    );
    builder.addCase(
      postSignUp.pending,
      (state: UserState, action: PayloadAction) => {
        state.loading = true;
        state.error = null;
      }
    );
    builder.addCase(postSignUp.fulfilled, (state: UserState) => {
      state.signUpSuccess = true;
      state.loading = false;
    });
    builder.addCase(
      postSignUp.rejected,
      (state: UserState, action: PayloadAction<any>) => {
        state.loading = false;
        state.error = action.payload;
        state.signUpSuccess = false;
      }
    );

    //delete user
    builder.addCase(
      deleteUser.pending,
      (state: UserState, action: PayloadAction) => {
        state.loading = true;
        state.error = null;
      }
    );
    builder.addCase(
      deleteUser.fulfilled,
      (state: UserState, action: PayloadAction<{ _id: string } | null>) => {
        state.loading = false;
        if (state.currentUser?.isAdmin) {
          state.usersInfo.users = state.usersInfo.users.filter(
            (user) => user._id !== action.payload?._id
          );
        } else {
          state.currentUser = null;
        }
      }
    );
    builder.addCase(
      deleteUser.rejected,
      (state: UserState, action: PayloadAction<any>) => {
        state.loading = false;
        state.error = action.payload;
      }
    );

    //sign out user
    builder.addCase(
      postSignOut.pending,
      (state: UserState, action: PayloadAction) => {
        state.loading = true;
        state.error = null;
      }
    );
    builder.addCase(postSignOut.fulfilled, (state: UserState) => {
      state.loading = false;
      state.currentUser = null;
    });
    builder.addCase(
      postSignOut.rejected,
      (state: UserState, action: PayloadAction<any>) => {
        state.loading = false;
        state.error = action.payload;
      }
    );

    //google sign in

    builder.addCase(
      getGoogleSignIn.fulfilled,
      (state: UserState, action: PayloadAction<IUserRes>) => {
        state.currentUser = action.payload;
        state.loading = false;
        state.error = null;
      }
    );
    builder.addCase(
      getGoogleSignIn.rejected,
      (state: UserState, action: PayloadAction<any>) => {
        state.error = action.payload;
      }
    );

    //get users
    builder.addCase(
      getUsers.pending,
      (state: UserState, action: PayloadAction) => {
        state.loading = true;
      }
    );
    builder.addCase(
      getUsers.fulfilled,
      (state: UserState, action: PayloadAction<IGetUserRes>) => {
        // state.users = action.payload;
        state.loading = false;
        state.error = null;

        const { users, lastMonthUsers, totalUsers } = action.payload;
        if (users?.length < 9) {
          state.showMore = false;
        } else {
          state.showMore = true;
        }

        state.usersInfo.totalUsers = totalUsers;

        state.usersInfo.users = [
          ...state.usersInfo.users,
          ...action.payload.users,
        ];
      }
    );
    builder.addCase(
      getUsers.rejected,
      (state: UserState, action: PayloadAction<any>) => {
        state.loading = false;
        state.error = action.payload;
      }
    );
    //get user
    builder.addCase(
      getUser.pending,
      (state: UserState, action: PayloadAction) => {
        state.loading = true;
      }
    );
    builder.addCase(
      getUser.fulfilled,
      (state: UserState, action: PayloadAction<IUserRes | null>) => {
        state.user = action.payload;
        state.loading = false;
      }
    );
    builder.addCase(
      getUser.rejected,
      (state: UserState, action: PayloadAction<any>) => {
        state.loading = false;
        state.error = action.payload;
      }
    );
  },
});

// Action creators are generated for each case reducer function
export const {
  signInFailure,
  signInSuccess,
  signInStart,
  setError,
  clearUserState,
  clearSignUpState,
  updateFailure,
  updateStart,
  updateSuccess,
  clearUpdateUserState,
  setUpdateUserError,
  clearUserInfo,
} = userSlice.actions;

export default userSlice.reducer;
