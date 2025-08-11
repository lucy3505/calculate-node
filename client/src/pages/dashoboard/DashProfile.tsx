import React, { ChangeEvent, FC, useEffect, useRef, useState } from "react";
import { RootState, useAppDispatch, useAppSelector } from "../../redux/store";
import { Alert, Button, Modal, TextInput } from "flowbite-react";
import {
  getDownloadURL,
  getStorage,
  ref,
  uploadBytesResumable,
} from "firebase/storage";
import { app } from "../../firebase";
import {
  putUpdateUser,
  setUpdateUserError,
  clearUpdateUserState,
  deleteUser,
  postSignOut,
} from "../../redux/user/userSlice";

import { CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import {
  clearImageState,
  setImageFile,
  setImageSuccess,
  uploadImageFromFirebase,
} from "../../redux/image/imageSlice";
import { HiOutlineExclamationCircle } from "react-icons/hi";
import { Link } from "react-router-dom";

export interface IProfileForm {
  username?: string;
  email?: string;
  password?: string;
  profilePicture?: string | null;
}
export const DashProfile: FC = () => {
  const dispatch = useAppDispatch();
  const {
    imageFile,
    imageFileUploadLoading,
    imageFileUploadError,
    imageFileUploadProgress,
    imageFileUrl,
    imageFileUploadSuccess,
  } = useAppSelector((state) => state.image);

  const { currentUser, updateUserSuccess, updateUserError, error, loading } =
    useAppSelector((state) => state.user);
  const [profileForm, setProfileForm] = useState<IProfileForm>({});
  const [showModal, setShowModel] = useState<boolean>(false);

  const filePickerRef = useRef<HTMLInputElement>(null);

  const handelImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      if (file) {
        dispatch(setImageFile(file));
      }
    }
  };

  const handleFormChange = (e: ChangeEvent<HTMLInputElement>) => {
    setProfileForm({
      ...profileForm,
      [e.target.id]: e.target.value,
    });
  };
  console.log(profileForm);

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("submit", profileForm);
    dispatch(clearUpdateUserState());

    if (Object.keys(profileForm).length === 0 && !imageFile) {
      return dispatch(setUpdateUserError("nothing changed"));
    }
    if (imageFile) {
      return uploadImage();
    } else {
      dispatch(putUpdateUser(profileForm));

      return;
    }
    // if (imageFileUploadLoading) {
    //   return dispatch(setUpdateUserError("waiting for image upload"));
    // }

    // dispatch(putUpdateUser(profileForm));
  };

  useEffect(() => {
    if (imageFileUploadSuccess) {
      setProfileForm((prevState) => {
        const newState = {
          ...profileForm,
          profilePicture: imageFileUrl,
        };
        dispatch(putUpdateUser(newState));
        dispatch(setImageSuccess(false));
        return newState;
      });
    }
  }, [imageFileUploadSuccess]);

  //   console.log(imageFileUploadProgress, imageFileUploadError);
  // useEffect(() => {
  //   if (imageFile) {
  //     uploadImage();
  //   }
  // }, [imageFile]);

  useEffect(() => {
    return () => {
      dispatch(clearUpdateUserState());
      dispatch(clearImageState());
    };
  }, []);

  useEffect(() => {
    if (updateUserSuccess) {
      setProfileForm({});
    }
  }, [updateUserSuccess]);

  const uploadImage = async () => {
    dispatch(uploadImageFromFirebase(""));
  };

  const handleDeleteUser = () => {
    dispatch(deleteUser(null));
  };

  const handleSignOut = () => {
    dispatch(postSignOut(null));
  };

  return (
    <div className="max-w-lg mx-auto p-3 w-full">
      <h1 className="my-7 text-center font-semibold text-3gl">profile</h1>

      <form className="flex flex-col gap-4" onSubmit={handleFormSubmit}>
        <input
          type="file"
          accept="image/*"
          onChange={handelImageChange}
          ref={filePickerRef}
          hidden
        />
        <div
          className="w-32 h-32 self-center cursor-pointer shadow-md overflow-hidden rounded-full relative"
          onClick={(e: React.MouseEvent<HTMLDivElement>) =>
            filePickerRef.current?.click()
          }
        >
          {imageFileUploadProgress && (
            <CircularProgressbar
              value={imageFileUploadProgress || 0}
              text={`${imageFileUploadProgress}%`}
              strokeWidth={5}
              styles={{
                root: {
                  width: "100%",
                  height: "100%",
                  position: "absolute",
                  top: 0,
                  left: 0,
                },
                path: {
                  stroke: `rgba(62,152,199,${imageFileUploadProgress / 100})`,
                },
              }}
            />
          )}
          <img
            src={imageFileUrl || currentUser?.profilePicture}
            alt="user"
            className={`rounded-full w-full h-full border-8 border-[lightgray] object-cover ${
              imageFileUploadProgress &&
              imageFileUploadProgress < 100 &&
              `opacity-50`
            }`}
          />
        </div>
        {imageFileUploadError && (
          <Alert color="failure">{imageFileUploadError}</Alert>
        )}
        <TextInput
          type="text"
          id="username"
          placeholder="username"
          defaultValue={currentUser?.username}
          onChange={handleFormChange}
        />
        <TextInput
          type="text"
          id="email"
          placeholder="email"
          defaultValue={currentUser?.email}
          onChange={handleFormChange}
        />
        <TextInput
          type="password"
          id="password"
          placeholder="password"
          onChange={handleFormChange}
        />
        <Button
          type="submit"
          gradientDuoTone="tealToLime"
          outline
          disabled={loading || imageFileUploadLoading}
        >
          {loading ? "Loading..." : "Update"}
        </Button>
        {currentUser && currentUser.isAdmin && (
          <Link to="/create-post">
            <Button
              type="button"
              gradientDuoTone="tealToLime"
              className="w-full"
            >
              Create a post
            </Button>
          </Link>
        )}
      </form>
      <div className="text-red-500 flex justify-between mt-5">
        <span className="cursor-pointer" onClick={() => setShowModel(true)}>
          Delete Account
        </span>
        <span className="cursor-pointer" onClick={() => handleSignOut()}>
          Sign out
        </span>
      </div>
      {updateUserSuccess && (
        <Alert color="success" className="mt-5">
          {updateUserSuccess}
        </Alert>
      )}
      {updateUserError && (
        <Alert color="failure" className="mt-5">
          {updateUserError}
        </Alert>
      )}
      {error && (
        <Alert color="failure" className="mt-5">
          {error}
        </Alert>
      )}

      <Modal
        show={showModal}
        onClose={() => setShowModel(false)}
        popup
        size="md"
      >
        <Modal.Header></Modal.Header>
        <Modal.Body>
          <div className="text-center">
            <HiOutlineExclamationCircle className="h-14 w-14 text-gray-400 dark:text-gray-200 mb-4 mx-auto" />
            <h3 className="mb-5 text-lg text-gray-500 dark:text-gray-400">
              Are you sure you want to delete your account
            </h3>
            <div className="flex justify-center gap-4">
              <Button color="failure" onClick={handleDeleteUser}>
                Yes, I'm sure
              </Button>
              <Button color="gray" onClick={() => setShowModel(false)}>
                No, cancel
              </Button>
            </div>
          </div>
        </Modal.Body>
      </Modal>
    </div>
  );
};
