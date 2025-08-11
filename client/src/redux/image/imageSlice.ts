import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { GLOBAL_LOADING } from "../../constants/global-constants";
import {
  getDownloadURL,
  getStorage,
  ref,
  uploadBytesResumable,
} from "firebase/storage";
import { app } from "../../firebase";
import { RootState } from "../store";
import userSlice, {
  clearUpdateUserState,
  updateSuccess,
} from "../user/userSlice";
import { setGlobalLoading } from "../global/globalSlice";

export const uploadImageFromFirebase = createAsyncThunk<any, any>(
  `/post/loadUpImage`,
  async (_, { rejectWithValue, getState, dispatch }) => {
    dispatch(setGlobalLoading(true));
    // setImageFileUploadError("");
    const storage = getStorage(app);
    const { imageFile } = (getState() as RootState).image;
    dispatch(imageStart());

    const fileName = new Date().getTime() + (imageFile?.name ?? "");
    const storageRef = ref(storage, fileName);
    const uploadTask = uploadBytesResumable(storageRef, imageFile as File);
    uploadTask.on(
      "state_changed",
      (snapshot) => {
        const progress =
          (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        dispatch(setImageFileUploadProgress(progress.toFixed(0)));
      },
      (error) => {
        dispatch(setGlobalLoading(false));
        dispatch(
          setImageFileUploadError(
            "could not upload Image file (file must be less than 2MB)"
          )
        );
      },
      () => {
        getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
          console.log("downloadURL:::::", downloadURL);
          dispatch(uploadImageSuccess(downloadURL));
          dispatch(setGlobalLoading(false));
          //   setProfileForm({ ...profileForm, profilePicture: downloadURL });
        });
      }
    );
  }
);

export interface IImageState {
  imageFileUploadError: string;
  imageFileUploadProgress: number | null;
  imageFile: File | null;
  imageFileUrl: string | null;

  imageFileUploadLoading: boolean;
  imageFileUploadSuccess: boolean;
}

const initialState: IImageState = {
  imageFileUploadError: "",
  imageFileUploadProgress: null,
  imageFile: null,
  imageFileUrl: null,
  imageFileUploadLoading: false,
  imageFileUploadSuccess: false,
};

export const imageSlice = createSlice({
  name: "image",
  initialState,
  reducers: {
    imageStart: (state) => {
      state.imageFileUploadError = "";
      state.imageFileUploadProgress = 0;
      state.imageFileUploadLoading = true;
      state.imageFileUploadSuccess = false;
    },
    uploadImageSuccess: (state, action) => {
      state.imageFileUploadError = "";

      state.imageFileUploadLoading = false;
      state.imageFileUploadSuccess = true;
      state.imageFile = null;
      state.imageFileUrl = action.payload;
    },
    setImageFile: (state, action) => {
      state.imageFile = action.payload;
      state.imageFileUrl = URL.createObjectURL(action.payload);
    },
    setImageUrl: (state, action) => {
      state.imageFileUrl = action.payload;
    },
    setImageFileUploadErrorInfo: (state, action) => {
      state.imageFileUploadError = action.payload;
    },
    setImageFileUploadError: (state, action) => {
      state.imageFileUploadProgress = null;
      state.imageFile = null;
      state.imageFileUrl = null;
      state.imageFileUploadLoading = false;
      state.imageFileUploadError = action.payload;
    },
    setImageFileUploadProgress: (state, action) => {
      state.imageFileUploadProgress = action.payload;
    },
    setImageSuccess: (state, action) => {
      state.imageFileUploadSuccess = action.payload;
    },
    clearImageState: (state) => {
      state.imageFileUploadError = "";
      state.imageFileUploadProgress = null;
      state.imageFile = null;
      state.imageFileUrl = null;
      state.imageFileUploadLoading = false;
      state.imageFileUploadSuccess = false;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(updateSuccess, (state, action) => {
      // 在这里清空 posts 的 state

      state.imageFileUploadProgress = null;
      state.imageFile = null;
    });
    builder.addCase(clearUpdateUserState, (state) => {
      state.imageFileUploadError = "";
    });
  },
});

export const {
  setImageFileUploadError,
  setImageFileUploadErrorInfo,
  setImageFile,
  setImageFileUploadProgress,
  clearImageState,
  imageStart,
  uploadImageSuccess,
  setImageSuccess,
  setImageUrl,
} = imageSlice.actions;

export default imageSlice.reducer;
