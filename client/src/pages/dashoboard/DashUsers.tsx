import React, { FC, memo, useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../redux/store";
import { deletePost } from "../../redux/posts/postSlice";
import { Table } from "flowbite-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { LMModal } from "../../components/modal";
import {
  IUserRes,
  clearUserInfo,
  deleteUser,
  getUsers,
} from "../../redux/user/userSlice";
import { FaCheck, FaTimes } from "react-icons/fa";

const DashUser: FC = () => {
  const { currentUser, usersInfo, showMore } = useAppSelector(
    (state) => state.user
  );
  const { users } = usersInfo;
  const [showModal, setShowModal] = useState<boolean>(false);
  const [userId, setUserId] = useState<string>("");
  const navigate = useNavigate();

  console.log(usersInfo);
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(clearUserInfo());
    if (currentUser?.isAdmin && currentUser?._id) {
      dispatch(getUsers(null));
    }
    return () => {
      dispatch(clearUserInfo());
    };
  }, []);

  const handleShowMore = () => {
    dispatch(getUsers({ startIndex: usersInfo.users.length.toString() }));
  };

  const handleDelete = (userId: string) => {
    setUserId(userId);
    setShowModal(true);
  };

  const confirmDelete = async () => {
    await dispatch(deleteUser(userId));
    setShowModal(false);
  };

  const handleEdit = (postId: string) => {
    navigate("/update-post/" + postId);
  };
  return (
    <div className="table-auto overflow-x-scroll md:mx-auto p-3 scrollbar-track-slate-100 scrollbar-thumb-slate-300 dark:scrollbar-track-slate-700 dark:scrollbar-thumb-slate-500">
      {currentUser?.isAdmin && users.length > 0 ? (
        <>
          <Table hoverable className="shadow-md">
            <Table.Head>
              <Table.HeadCell>Date created</Table.HeadCell>
              <Table.HeadCell>User image</Table.HeadCell>
              <Table.HeadCell>Username</Table.HeadCell>
              <Table.HeadCell>Email</Table.HeadCell>
              <Table.HeadCell>Admin</Table.HeadCell>
              <Table.HeadCell>Delete</Table.HeadCell>
            </Table.Head>
            {users.map((user: IUserRes) => (
              <Table.Body className="divide-y" key={user._id}>
                <Table.Row className="bg-white dark:border-gray-700 dark:bg-gray-800">
                  <Table.Cell>
                    {new Date(user.createAt).toLocaleDateString()}
                  </Table.Cell>
                  <Table.Cell>
                    <img
                      src={user.profilePicture}
                      alt={user.username}
                      className="w-10 h-10 object-cover bg-grey-500 rounded-full"
                    />
                  </Table.Cell>
                  <Table.Cell>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {user.username}
                    </span>
                  </Table.Cell>
                  <Table.Cell>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {user.email}
                    </span>
                  </Table.Cell>
                  <Table.Cell>
                    {user.isAdmin ? (
                      <FaCheck className="text-green-500" />
                    ) : (
                      <FaTimes className="text-red-500" />
                    )}
                  </Table.Cell>
                  <Table.Cell>
                    <span
                      className="font-medium text-red-500 hover:underline cursor-pointer"
                      onClick={() => handleDelete(user._id)}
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

export const DashUsers = memo(DashUser);
