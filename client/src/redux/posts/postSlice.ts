import { PayloadAction, createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { GLOBAL_LOADING } from "../../constants/global-constants";
import { AppDispatch, RootState } from "../store";
import { IFormData } from "../../pages/signIn";
import { GoogleAuthProvider, signInWithPopup, getAuth } from "firebase/auth";
import { app } from "../../firebase";
import { ISignUpForm } from "../../pages/signUp";
import { useRequest } from "../../hooks/useRequest";
import { setPartLoading } from "../global/globalSlice";

type PostType = "recent" | "popular" | "all";
export type IReqObj = {
  startIndex?: string;
  postId?: string;
  slug?: string;
  limit?: string;
  type?: PostType;
} | null;

export const getPosts = createAsyncThunk<
  IPostArrRes,
  IReqObj,
  { dispatch: AppDispatch; state: RootState }
>(
  `/get/posts/${GLOBAL_LOADING}`,
  async (reqObj, { rejectWithValue, getState, dispatch }) => {
    const { currentUser } = getState().user;
    if (!currentUser) return rejectWithValue("No user found");
    let params: IReqObj;
    if (reqObj?.type) {
      const { type, ...rest } = reqObj;
      params = rest;
    } else {
      params = reqObj;
    }

    const reqParams = params ? new URLSearchParams(params).toString() : "";
    const userId = currentUser._id;
    const request = useRequest(dispatch);
    const data = await request(
      `/api/post/getposts?userId=${userId}&${reqParams}`
    );

    if (data.success === false) {
      return rejectWithValue(data.message);
    }

    return { ...data, type: reqObj?.type };
  }
);

type IPostId = string;

export const deletePost = createAsyncThunk<
  object,
  IPostId,
  { dispatch: AppDispatch; state: RootState }
>(`/delete/posts/`, async (postId, { rejectWithValue, getState, dispatch }) => {
  const { currentUser } = getState().user;
  if (!currentUser) return rejectWithValue("No user found");
  //   const reqParams = reqObj ? new URLSearchParams(reqObj).toString() : "";
  const userId = currentUser._id;
  const request = useRequest(dispatch);
  dispatch(setPartLoading(true));
  const data = await request(`/api/post/deletepost/${postId}/${userId}`, {
    method: "DELETE",
  });
  dispatch(setPartLoading(false));
  if (data.success === false) {
    return rejectWithValue(data.message);
  }

  return { _id: postId };
});

export interface IPost {
  userId: string;
  content: string;
  title: string;
  image: string;
  category: string;
  slug: string;
  updatedAt: string;
  _id: string;
  createAt: string;
}

export type IPostArrRes = {
  posts: IPost[];
  lastMonthPosts: number;
  totalPosts: number;
  type?: PostType;
};

interface PostState {
  loading: boolean;
  error: string | null;
  posts: IPost[];
  lastMonthPosts?: number;
  totalPosts?: number;
  showMore: boolean;
  recentPosts: IPost[];
}

const initialState: PostState = {
  loading: false,
  error: null,
  posts: [],
  lastMonthPosts: 0,
  totalPosts: 0,
  showMore: true,
  recentPosts: [],
};

export const postSlice = createSlice({
  name: "post",
  initialState,
  reducers: {
    setPosts: (state, action) => {
      state.posts = action.payload;
      state.error = null;
    },
    clearPosts: (state) => {
      state.posts = [];
      state.totalPosts = 0;
      state.lastMonthPosts = 0;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    //get posts
    builder.addCase(
      getPosts.pending,
      (state: PostState, action: PayloadAction) => {
        state.loading = true;
      }
    );
    builder.addCase(
      getPosts.fulfilled,
      (state: PostState, action: PayloadAction<IPostArrRes>) => {
        state.loading = false;
        state.lastMonthPosts = action.payload?.lastMonthPosts;
        state.totalPosts = action.payload?.totalPosts;
        console.log("posts:::", state.posts);
        const posts = action.payload.posts;
        const type = action.payload.type;
        if (type === "recent") {
          state.recentPosts = posts;
          return;
        }
        if (posts.length < 9) {
          state.showMore = false;
        } else {
          state.showMore = true;
        }
        state.posts = [...state.posts, ...action.payload.posts];
      }
    );
    builder.addCase(
      getPosts.rejected,
      (state: PostState, action: PayloadAction<any>) => {
        state.loading = false;
        state.error = action.payload;
      }
    );

    //delete post
    builder.addCase(
      deletePost.rejected,
      (state: PostState, action: PayloadAction<any>) => {
        state.error = action.payload;
      }
    );
    builder.addCase(
      deletePost.fulfilled,
      (state: PostState, action: PayloadAction<any>) => {
        state.posts = state.posts.filter(
          (post) => post._id !== action.payload._id
        );
      }
    );
  },
});

// Action creators are generated for each case reducer function
export const { setPosts, clearPosts } = postSlice.actions;

export default postSlice.reducer;
