import { PayloadAction, createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { AppDispatch, RootState } from "../store";
import { request } from "../../utils/request";
import { setPartLoading } from "../global/globalSlice";

export type ICommentRes = {
  content: string;
  userId: string;
  postId: string;
  _id: string;
  createAt: Date;
  likes: Array<string>;
  numberOfLikes: number;
  updatedAt: Date;
};

interface IReqParamObj {
  content: string;
  postId: string | undefined;
}
interface IReqObj extends IReqParamObj {
  userId: string;
}

export const createComment = createAsyncThunk<
  ICommentRes,
  IReqParamObj,
  { dispatch: AppDispatch; state: RootState }
>(`/create/comment/`, async (req, { rejectWithValue, getState, dispatch }) => {
  const { currentUser } = getState().user;
  if (!currentUser) return rejectWithValue("No user found");
  // const reqParams = reqObj ? new URLSearchParams(reqObj).toString() : "";
  // const userId = currentUser._id;
  // const request = useRequest(dispatch);
  const reqObj: IReqObj = { userId: currentUser?._id, ...req };
  const data = await request(`/api/comment/create`, {
    method: "POST",
    body: JSON.stringify(reqObj),
  });

  if (data.success === false) {
    return rejectWithValue(data.message);
  }

  return data;
});

type ICommentsRes = Array<ICommentRes>;

export const getPostComments = createAsyncThunk<
  ICommentsRes,
  { postId: string | undefined } | null,
  { dispatch: AppDispatch; state: RootState }
>(`/get/comment/`, async (req, { rejectWithValue, getState, dispatch }) => {
  // const { postId } = req;
  const { currentUser } = getState().user;
  if (!req?.postId && !currentUser?.isAdmin) {
    rejectWithValue("No post id found");
    return;
  }
  const data = await request(
    `/api/comment/getPostComments/${req?.postId ? req.postId : ""}`,
    {
      method: "GET",
    }
  );
  if (data.success === false) {
    return rejectWithValue(data.message);
  }

  return data;
});

export const putCommentLike = createAsyncThunk<
  ICommentRes,
  { commentId: string | undefined },
  { dispatch: AppDispatch; state: RootState }
>(`/put/commentLike/`, async (req, { rejectWithValue, getState, dispatch }) => {
  const { commentId } = req;
  if (!commentId) {
    rejectWithValue("No comment id found");
    return;
  }
  const data = await request(`/api/comment/likeComment/${commentId}`, {
    method: "PUT",
  });
  if (data.success === false) {
    return rejectWithValue(data.message);
  }

  return data;
});

export const putEditComment = createAsyncThunk<
  ICommentRes,
  { commentId: string | undefined; content: string },
  { dispatch: AppDispatch; state: RootState }
>(`/put/editComment/`, async (req, { rejectWithValue, getState, dispatch }) => {
  const { commentId } = req;
  if (!commentId) {
    rejectWithValue("No comment id found");
    return;
  }
  const data = await request(`/api/comment/editComment/${commentId}`, {
    method: "PUT",
    body: JSON.stringify({ content: req.content }),
  });
  if (data.success === false) {
    return rejectWithValue(data.message);
  }

  return data;
});

type IDeleteCommentRes = { commentId: string } | undefined;

export const deleteComment = createAsyncThunk<
  IDeleteCommentRes,
  { commentId: string | undefined },
  { dispatch: AppDispatch; state: RootState }
>(`/delete/comment/`, async (req, { rejectWithValue, getState, dispatch }) => {
  const { commentId } = req;
  if (!commentId) {
    rejectWithValue("No comment id found");
    return;
  }
  dispatch(setPartLoading(true));
  const data = await request(`/api/comment/deleteComment/${commentId}`, {
    method: "DELETE",
  });
  dispatch(setPartLoading(false));
  if (data.success === false) {
    return rejectWithValue(data.message);
  }

  return { commentId };
});

type IGeAllCommentsRes = {
  comments: Array<ICommentRes>;
  totalComments: number;
  lastMonthComment: number;
};
type IGeAllCommentsParams = {
  startIndex?: string;
  limit?: string;
  sort?: string;
} | null;
export const getComments = createAsyncThunk<
  IGeAllCommentsRes,
  IGeAllCommentsParams,
  { dispatch: AppDispatch; state: RootState }
>(`/get/comments/`, async (reqObj, { rejectWithValue, getState, dispatch }) => {
  const { currentUser } = getState().user;
  if (!currentUser?.isAdmin) {
    rejectWithValue("you are not allowed to view this page");
    return;
  }

  const reqParams = reqObj ? new URLSearchParams(reqObj).toString() : "";
  const data = await request(`/api/comment/getComments?${reqParams}`, {
    method: "GET",
  });
  if (data.success === false) {
    return rejectWithValue(data.message);
  }
  return data;
});

type commentState = {
  content: string;
  loading: boolean;
  userId: string;
  likes: Array<number>;
  numberOfLikes: number;
  error: any;
  comments: Array<ICommentRes>;
  allComments: Array<ICommentRes>;
  showMore: boolean;
  totalComments: number;
  lastMonthComment: number;
};
const initialState: commentState = {
  loading: false,
  numberOfLikes: 0,
  likes: [],
  userId: "",
  content: "",
  error: null,
  comments: [],
  allComments: [],
  showMore: false,
  totalComments: 0,
  lastMonthComment: 0,
};
export const commentSlice = createSlice({
  name: "comment",
  initialState,
  reducers: {
    setComments: (state, action: PayloadAction<string>) => {
      state.content = action.payload;
    },
    clearAllComments: (state) => {
      state.allComments = [];
      state.totalComments = 0;
      state.lastMonthComment = 0;
    },
    // addComment: (state, action: PayloadAction<string>) => {
    // state.content.push(action.payload);
    // },
    // removeComment: (state, action: PayloadAction<string>) => {
    // state.comments = state.comments.filter(
    //     (comment) => comment.id !== action.payload
    // );
    // },
  },
  extraReducers: (builder) => {
    builder.addCase(createComment.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(createComment.fulfilled, (state, action) => {
      state.loading = false;
      state.content = action.payload.content;
      state.comments = [action.payload, ...state.comments];
    });
    builder.addCase(createComment.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });
    builder.addCase(getPostComments.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(getPostComments.fulfilled, (state, action) => {
      state.loading = false;
      state.comments = action.payload;
    });
    builder.addCase(getPostComments.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });

    //comment like
    builder.addCase(putCommentLike.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(
      putCommentLike.fulfilled,
      (state, action: PayloadAction<ICommentRes>) => {
        state.loading = false;
        const comment = action.payload;

        state.comments = state.comments.map((c) =>
          c._id === comment._id ? comment : c
        );
      }
    );
    builder.addCase(putCommentLike.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });
    //edit comment
    builder.addCase(putEditComment.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(
      putEditComment.fulfilled,
      (state, action: PayloadAction<ICommentRes>) => {
        state.loading = false;
        const comment = action.payload;

        state.comments = state.comments.map((c) =>
          c._id === comment._id ? comment : c
        );
      }
    );
    builder.addCase(putEditComment.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });

    //delete comment
    builder.addCase(deleteComment.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(
      deleteComment.fulfilled,
      (state, action: PayloadAction<IDeleteCommentRes>) => {
        const commentId = action.payload?.commentId;
        state.loading = false;
        state.comments = state.comments.filter(
          (comment) => comment._id !== commentId
        );
        state.allComments = state.allComments.filter(
          (comment) => comment._id !== commentId
        );
      }
    );
    builder.addCase(deleteComment.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });

    //get comments
    builder.addCase(getComments.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(
      getComments.fulfilled,
      (state, action: PayloadAction<IGeAllCommentsRes>) => {
        state.loading = false;
        state.error = null;
        const { comments, totalComments, lastMonthComment } = action.payload;
        if (comments?.length < 9) {
          state.showMore = false;
        } else {
          state.showMore = true;
        }
        state.allComments = [...state.allComments, ...comments];
        state.totalComments = totalComments;
        state.lastMonthComment = lastMonthComment;
      }
    );
    builder.addCase(getComments.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
      //   state.content = action.error.message || "";
    });
  },
});
export const { clearAllComments } = commentSlice.actions;

export default commentSlice.reducer;
