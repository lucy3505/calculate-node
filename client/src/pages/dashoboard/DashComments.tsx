import React, { FC, memo, useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../redux/store";
import { useNavigate } from "react-router-dom";
import {
  IUserRes,
  clearUserInfo,
  deleteUser,
  getUsers,
} from "../../redux/user/userSlice";
import { Table } from "flowbite-react";
import { FaCheck, FaTimes } from "react-icons/fa";
import { LMModal } from "../../components/modal";
import {
  ICommentRes,
  clearAllComments,
  deleteComment,
  getComments,
} from "../../redux/comment/commentSlice";
import moment from "moment";

type IProps = {};
export const DashComments: FC<IProps> = () => {
  const { currentUser, usersInfo } = useAppSelector((state) => state.user);
  const { allComments, showMore } = useAppSelector((state) => state.comment);

  const { users } = usersInfo;
  const [showModal, setShowModal] = useState<boolean>(false);
  const [commentId, setCommentId] = useState<string>("");
  const navigate = useNavigate();

  console.log(usersInfo);
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(clearAllComments());
    dispatch(getComments(null));
    return () => {
      dispatch(clearAllComments());
    };
  }, []);

  const handleShowMore = () => {
    dispatch(getComments({ startIndex: allComments.length.toString() }));
  };

  const handleDelete = (commentId: string) => {
    setCommentId(commentId);
    setShowModal(true);
  };

  const confirmDelete = async () => {
    await dispatch(deleteComment({ commentId }));
    setShowModal(false);
  };

  const handleEdit = (postId: string) => {
    navigate("/update-post/" + postId);
  };
  return (
    <div className="table-auto overflow-x-scroll md:mx-auto p-3 scrollbar-track-slate-100 scrollbar-thumb-slate-300 dark:scrollbar-track-slate-700 dark:scrollbar-thumb-slate-500">
      {currentUser?.isAdmin && allComments.length > 0 ? (
        <>
          <Table hoverable className="shadow-md">
            <Table.Head>
              <Table.HeadCell>Data updated</Table.HeadCell>
              <Table.HeadCell>comment content</Table.HeadCell>
              <Table.HeadCell>number of likes</Table.HeadCell>
              <Table.HeadCell>postid</Table.HeadCell>
              <Table.HeadCell>userid</Table.HeadCell>
              <Table.HeadCell>Delete</Table.HeadCell>
            </Table.Head>
            {allComments.map((c: ICommentRes) => (
              <Table.Body className="divide-y" key={c._id}>
                <Table.Row className="bg-white dark:border-gray-700 dark:bg-gray-800">
                  <Table.Cell>
                    {moment(c.updatedAt).format("DD/MM/YYYY")}
                  </Table.Cell>
                  <Table.Cell>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {c.content}
                    </span>
                  </Table.Cell>
                  <Table.Cell>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {c.numberOfLikes}
                    </span>
                  </Table.Cell>
                  <Table.Cell>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {c.postId}
                    </span>
                  </Table.Cell>
                  <Table.Cell>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {c.userId}
                    </span>
                  </Table.Cell>
                  <Table.Cell>
                    <span
                      className="font-medium text-red-500 hover:underline cursor-pointer"
                      onClick={() => handleDelete(c._id)}
                    >
                      Delete
                    </span>
                  </Table.Cell>
                  {/* <Table.Cell>
                        <span
                          className="font-medium text-green-500 hover:underline cursor-pointer"
                          onClick={() => handleEdit(post._id)}
                        >
                          Edit
                        </span>
                      </Table.Cell> */}
                </Table.Row>
              </Table.Body>
            ))}
          </Table>
          {showMore && (
            <button
              className="w-full text-teal-500  self-center text-sm py-7"
              onClick={handleShowMore}
            >
              show more
            </button>
          )}
        </>
      ) : (
        <p>No posts found</p>
      )}
      <LMModal
        title="Are you sure you want to delete this user?"
        confirmEvent={() => confirmDelete()}
        showModal={showModal}
        handleClose={() => setShowModal(false)}
      />
    </div>
  );
};

export const DashUsers = memo(DashComments);
