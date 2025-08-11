import { Alert, Button, TextInput, Textarea } from "flowbite-react";
import React, { FC, useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../redux/store";
import { Link, useNavigate } from "react-router-dom";
import {
  ICommentRes,
  createComment,
  getPostComments,
  putCommentLike,
} from "../redux/comment/commentSlice";
import { PayloadAction } from "@reduxjs/toolkit";
import { Comment } from "./Comment";

export interface ICommentProp {
  postId?: string;
}

export const CommentSection: FC<ICommentProp> = (props) => {
  const { postId } = props;
  const { currentUser } = useAppSelector((state) => state.user);
  const { content, error, comments } = useAppSelector((state) => state.comment);
  const dispatch = useAppDispatch();
  const [comment, setComment] = useState<string>("");
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(getPostComments({ postId: postId }));
  }, [postId]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setComment(e.target.value);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("submit", comment);
    if (!comment || comment.length > 200) return;

    const resultAction = await dispatch(
      createComment({ content: comment, postId })
    );
    if (createComment.fulfilled.match(resultAction)) {
      setComment("");
      const commentData = (resultAction as PayloadAction<ICommentRes>).payload;
      console.log("New comment data:", commentData);
    } else {
      if (resultAction.payload) {
        // If a server error occurred, it will be here
        console.log("Server error:", resultAction.payload);
      } else {
        // If a network error occurred, it will be here
        console.log("Network error:", resultAction.error);
      }
    }
    console.log("content", content);
  };

  const handleLike = (commentId: string) => {
    if (!currentUser) {
      navigate("/sign-in");
      return;
    } else {
      dispatch(putCommentLike({ commentId }));
    }
  };

  const handleEdit = (commnet: ICommentRes, editedContent: string) => {
    console.log("edited content", editedContent);
  };

  return (
    <div className="max-w-2xl mx-auto w-full p-3">
      {currentUser ? (
        <div className="flex items-center gap-1 my-5 text-gray-500 text-sm">
          <p>Signed in as:</p>

          <img
            src={currentUser.profilePicture}
            alt=""
            className="h-5 w-5 object-cover rounded-full"
          />
          <Link
            to={"/dashboard?tab=profile"}
            className="text-xs text-cyan-600 hover:underline"
          >
            @{currentUser.username}
          </Link>
        </div>
      ) : (
        <div className="text-sm text-teal-500 my-5 flex gap-2">
          You must be signed in to comment
          <Link className="text-blue-500 hover:underline" to={"/sign-in"}>
            Sign In
          </Link>
        </div>
      )}
      {currentUser && (
        <form
          className="border border-teal-500 rounded-md p-3"
          onSubmit={handleSubmit}
        >
          <Textarea
            placeholder="Add a comment..."
            rows={3}
            maxLength={200}
            onChange={handleChange}
            value={comment}
            id="comment"
          />
          <div className="flex justify-between items-center mt-5">
            <p className="text-gray-500 text-xs">
              {200 - comment.length} characters remaining
            </p>
            <Button outline gradientDuoTone="tealToLime" type="submit">
              Submit
            </Button>
          </div>
          {error && (
            <Alert color="failure" className="mt-5">
              {error}
            </Alert>
          )}
        </form>
      )}
      {comments.length === 0 ? (
        <p className="text-sm my-5">no comments yet!</p>
      ) : (
        <>
          <div className="text-sm my-5 flex items-center gap-1">
            <p>Comments</p>
            <div className="border border-gray-400 py-1 px-2 rounded-sm">
              <p>{comments.length}</p>
            </div>
          </div>
          <div className="mt-5">
            {comments.map((comment: ICommentRes) => (
              <Comment
                key={comment._id}
                comment={comment}
                onLike={handleLike}
                onEdit={handleEdit}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};
