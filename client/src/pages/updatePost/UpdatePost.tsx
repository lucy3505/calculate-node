import { Alert, Button, FileInput, Select, TextInput } from "flowbite-react";
import React, { ChangeEvent, FC, useEffect, useState } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { useAppDispatch, useAppSelector } from "../../redux/store";
import {
  clearImageState,
  setImageFile,
  setImageFileUploadError,
  setImageFileUploadErrorInfo,
  setImageFileUploadProgress,
  setImageSuccess,
  setImageUrl,
  uploadImageFromFirebase,
} from "../../redux/image/imageSlice";
import { CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import { useNavigate, useParams } from "react-router-dom";
import { clearPosts, getPosts } from "../../redux/posts/postSlice";

export interface ICreatePostForm {
  title?: string;
  content?: string;
  category?: string;
  image?: string | null;
  _id?: string;
}
export const UpdatePost: FC = () => {
  const { postId } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState<ICreatePostForm>({});
  const [hasSubmitted, setHasSubmitted] = useState<boolean>(false);
  const [publishError, setPublishError] = useState<string>("");

  const dispatch = useAppDispatch();
  const { posts } = useAppSelector((state) => state.post);

  useEffect(() => {
    if (postId) {
      dispatch(clearPosts());
      dispatch(getPosts({ postId }));
    }
  }, [postId]);

  useEffect(() => {
    if (posts.length === 1) {
      setForm(posts[0]);
      dispatch(setImageUrl(posts[0].image));
      dispatch(setImageFileUploadProgress(100));
    }
  }, [posts]);

  const {
    imageFileUploadLoading,
    imageFileUploadError,
    imageFileUploadProgress,
    imageFileUrl,
    imageFileUploadSuccess,
    imageFile,
  } = useAppSelector((state) => state.image);

  const { currentUser } = useAppSelector((state) => state.user);

  const handelImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      if (file) {
        dispatch(setImageFile(file));
      }
    }
  };

  const uploadImage = async () => {
    if (!imageFile) {
      return dispatch(setImageFileUploadErrorInfo("Please select an image"));
    }
    await dispatch(uploadImageFromFirebase(""));
  };

  useEffect(() => {
    if (imageFile) {
      dispatch(setImageFileUploadErrorInfo(null));
    }
  }, [imageFile]);

  useEffect(() => {
    if (imageFileUploadSuccess) {
      setForm((prevState: ICreatePostForm) => {
        const newState = {
          ...prevState,
          image: imageFileUrl,
        };
        // dispatch(putUpdateUser(newState));
        dispatch(setImageSuccess(false));
        return newState;
      });
    }
  }, [imageFileUploadSuccess]);

  useEffect(() => {
    if (imageFile) {
      dispatch(setImageFileUploadProgress(null));
    }
  }, [imageFile]);
  console.log(form);

  useEffect(() => {
    if (hasSubmitted && (imageFileUploadSuccess || imageFileUrl)) {
      fetchUpdatePost();
    }
  }, [hasSubmitted, imageFileUploadProgress, imageFileUploadSuccess]);

  const fetchUpdatePost = async () => {
    const currentForm = { ...form, image: imageFileUrl };
    try {
      const res = await fetch(
        `/api/post/updatepost/${form._id}/${currentUser?._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(currentForm),
        }
      );
      setHasSubmitted(false);
      const data = await res.json();
      if (data.success === false) {
        setPublishError(data.message);
        return;
      }
      if (res.ok) {
        setPublishError("");
        navigate(`/post/${data.slug}`);
      }
      if (!res.ok) {
        setPublishError(data.message);
        return;
      }
    } catch (error: any) {
      return setPublishError(error.message);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(form);
    if (!imageFile && !imageFileUrl) {
      return setPublishError("Please upload an image");
    }
    if (!imageFileUploadProgress) {
      await uploadImage();
    }

    setHasSubmitted(true);
  };

  useEffect(() => {
    return () => {
      dispatch(clearImageState());
    };
  }, []);

  return (
    <div className="p-3 max-w-3xl mx-auto min-h-screen">
      <h1 className="text-center text-3xl my-7 font-semibold">Update Post</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-4 sm:flex-row justify-between">
          <TextInput
            type="text"
            placeholder="Title"
            color="success"
            id="title"
            className="flex-1"
            required
            onChange={(e: ChangeEvent<HTMLInputElement>) => {
              setForm({ ...form, title: e.target.value });
            }}
            value={form.title}
          />
          <Select
            onChange={(e: ChangeEvent<HTMLSelectElement>) => {
              setForm({ ...form, category: e.target.value });
            }}
            value={form.category}
          >
            <option value="uncategorized">Select a category</option>
            <option value="javascript">JavaScript</option>
            <option value="reactjs">React.js</option>
            <option value="nextjs">Next.js</option>
          </Select>
        </div>
        <div className="flex gap-4 items-center justify-between border-4 border-teal-500 border-dotted p-3">
          <FileInput
            accept="image/*"
            id="image"
            typeof="file"
            color="success"
            onChange={handelImageChange}
          />
          <Button
            outline
            color="success"
            size="sm"
            type="button"
            gradientDuoTone="tealToLime"
            disabled={imageFileUploadProgress ? true : false}
          >
            {imageFileUploadProgress ? (
              <div className="w-16 h-16">
                <CircularProgressbar
                  value={imageFileUploadProgress}
                  text={`${imageFileUploadProgress || 0}%`}
                />
              </div>
            ) : (
              <div onClick={uploadImage}> Upload image</div>
            )}
          </Button>
        </div>
        {imageFileUploadError && (
          <Alert color="failure">{imageFileUploadError}</Alert>
        )}
        {imageFileUrl && (
          <img
            src={imageFileUrl}
            alt="upload"
            className="w-full h-72 object-cover"
          />
        )}
        <ReactQuill
          theme="snow"
          placeholder="write something"
          className="h-72 mb-12"
          onChange={(content) => {
            setForm({ ...form, content });
          }}
          value={form.content}

          // Remove the "required" attribute
        />
        <Button type="submit" gradientDuoTone="tealToLime">
          Update post
        </Button>
        {publishError && <Alert color="failure">{publishError}</Alert>}
      </form>
    </div>
  );
};
