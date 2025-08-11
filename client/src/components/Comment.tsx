import React, { ChangeEvent, FC, useEffect, useState } from "react";
import {
  ICommentRes,
  deleteComment,
  putEditComment,
} from "../redux/comment/commentSlice";
import { useAppDispatch, useAppSelector } from "../redux/store";
import { IUserRes, getUser } from "../redux/user/userSlice";
import moment from "moment";
import { FaThumbsUp } from "react-icons/fa";
import { Button, Textarea } from "flowbite-react";
import { LMModal } from "./modal/Modal";
import { useNavigate } from "react-router-dom";
type IProps = {
  comment: ICommentRes;
  onLike: (commentId: string) => void;
  onEdit: (comment: ICommentRes, content: string) => void;
};

export const Comment: FC<IProps> = (props) => {
  const { comment, onLike } = props;
  const [isEditing, setIsEditing] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editContent, setEditContent] = useState(comment.content);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { user, currentUser } = useAppSelector((state) => state.user);

  useEffect(() => {
    dispatch(getUser({ userId: comment.userId }));
  }, [comment]);

  const handleEdit = () => {
    setIsEditing(true);
    setEditContent(comment.content);
  };

  const handleSave = async () => {
    const resultAction = await dispatch(
      putEditComment({ commentId: comment._id, content: editContent })
    );
    if (putEditComment.fulfilled.match(resultAction)) {
      setIsEditing(false);
    } else {
      if (resultAction.payload) {
        // If a server error occurred, it will be here
        console.log("Server error:", resultAction.payload);
      } else {
        // If a network error occurred, it will be here
        console.log("Network error:", resultAction.error);
      }
    }
  };

  const handleDelete = () => {
    if (!currentUser) {
      navigate("/sign-in");
      return;
    }
    setShowModal(true);
  };

  const confirmDelete = async () => {
    await dispatch(deleteComment({ commentId: comment._id }));
    setShowModal(false);
  };
  return (
    <div className="flex p-4 border-b dark:border-gray-600 text-sm">
      <div className="flex-shrink-0 mr-3">
        <img
          src={user?.profilePicture}
          alt="avatar"
          className="w-10 h-10 rounded-full bg-gray-200"
        />
      </div>
      <div className="flex-1">
        <div className="flex items-center mb-1">
          <span className="font-bold mr-1 text-xs truncate">
            {user ? `@${user.username}` : `anonymous user`}
          </span>
          <span className="text-gray-500 text-xs">
            {moment(comment.createAt).fromNow()}
          </span>
        </div>
        {isEditing ? (
          <>
            <Textarea
              className="mb-2"
              value={editContent}
              rows={3}
              onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
                setEditContent(e.target.value)
              }
            />
            <div className="flex justify-end gap-2 text-sm">
              <Button
                type="button"
                size="sm"
                gradientDuoTone="tealToLime"
                onClick={handleSave}
              >
                Save
              </Button>
              <Button
                type="button"
                size="sm"
                gradientDuoTone="tealToLime"
                outline
                onClick={() => setIsEditing(false)}
              >
                Cancel
              </Button>
            </div>
          </>
        ) : (
          <>
            <p className="text-gray-500 pb-2">{comment.content}</p>
            <div className="flex items-center pt-2 text-xs border-t dark:border-gray-700 max-w-fit gap-2">
              <button
                className={`text-gray-400 hover:text-green-500" ${
                  currentUser &&
                  comment.likes.includes(currentUser?._id) &&
                  "text-green-500"
                }`}
                type="button"
              >
                <FaThumbsUp
                  onClick={() => onLike(comment._id)}
                  className="text-sm"
                />
              </button>
              <p className="text-gray-400">
                {comment.numberOfLikes > 0 &&
                  comment.numberOfLikes +
                    " " +
                    (comment.numberOfLikes === 1 ? "like" : "likes")}
              </p>
              {currentUser &&
                (currentUser._id === comment.userId || currentUser.isAdmin) && (
                  <>
                    {" "}
                    <button
                      className="text-gray-400 hover:text-green-500"
                      type="button"
                      onClick={handleEdit}
                    >
                      Edit
                    </button>
                    <button
                      className="text-gray-400 hover:text-red-500"
                      type="button"
                      onClick={handleDelete}
                    >
                      Delete
                    </button>
                  </>
                )}
            </div>
          </>
        )}
      </div>
      <LMModal
        title="Are you sure you want to delete this post?"
        confirmEvent={() => confirmDelete()}
        showModal={showModal}
        handleClose={() => setShowModal(false)}
      />
    </div>
  );
};
