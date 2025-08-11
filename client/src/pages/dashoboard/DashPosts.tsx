import React, { FC, memo, useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../redux/store";
import {
  IPost,
  getPosts,
  setPosts,
  deletePost,
} from "../../redux/posts/postSlice";
import { Table } from "flowbite-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { LMModal } from "../../components/modal";

const DashPost: FC = () => {
  const { currentUser } = useAppSelector((state) => state.user);
  const { posts, showMore } = useAppSelector((state) => state.post);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [postId, setPostId] = useState<string>("");
  const navigate = useNavigate();

  console.log(posts);
  const dispatch = useAppDispatch();
  useEffect(() => {
    if (currentUser?.isAdmin && currentUser?._id) {
      dispatch(getPosts(null));
    }
    return () => {
      dispatch(setPosts([]));
    };
  }, []);

  const handleShowMore = () => {
    dispatch(getPosts({ startIndex: posts.length.toString() }));
  };

  const handleDelete = (postId: string) => {
    setPostId(postId);
    setShowModal(true);
  };

  const confirmDelete = async () => {
    await dispatch(deletePost(postId));
    setShowModal(false);
  };

  const handleEdit = (postId: string) => {
    navigate("/update-post/" + postId);
  };
  return (
    <div className="table-auto overflow-x-scroll md:mx-auto p-3 scrollbar-track-slate-100 scrollbar-thumb-slate-300 dark:scrollbar-track-slate-700 dark:scrollbar-thumb-slate-500">
      {currentUser?.isAdmin && posts.length > 0 ? (
        <>
          <Table hoverable className="shadow-md">
            <Table.Head>
              <Table.HeadCell>Date updated</Table.HeadCell>
              <Table.HeadCell>Post image</Table.HeadCell>
              <Table.HeadCell>Post title</Table.HeadCell>
              <Table.HeadCell>Category</Table.HeadCell>
              <Table.HeadCell>Delete</Table.HeadCell>
              <Table.HeadCell>
                <span>Edit</span>
              </Table.HeadCell>
            </Table.Head>
            {posts.map((post: IPost) => (
              <Table.Body className="divide-y" key={post._id}>
                <Table.Row className="bg-white dark:border-gray-700 dark:bg-gray-800">
                  <Table.Cell>
                    {new Date(post.updatedAt).toLocaleDateString()}
                  </Table.Cell>
                  <Table.Cell>
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-20 h-10 object-cover bg-grey-500"
                    />
                  </Table.Cell>
                  <Table.Cell>
                    <Link
                      className="font-medium text-gray-900 dark:text-white"
                      to={`/post/${post.slug}`}
                    >
                      {post.title}
                    </Link>
                  </Table.Cell>
                  <Table.Cell>{post.category}</Table.Cell>
                  <Table.Cell>
                    <span
                      className="font-medium text-red-500 hover:underline cursor-pointer"
                      onClick={() => handleDelete(post._id)}
                    >
                      Delete
                    </span>
                  </Table.Cell>
                  <Table.Cell>
                    <span
                      className="font-medium text-green-500 hover:underline cursor-pointer"
                      onClick={() => handleEdit(post._id)}
                    >
                      Edit
                    </span>
                  </Table.Cell>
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
        title="Are you sure you want to delete this post?"
        confirmEvent={() => confirmDelete()}
        showModal={showModal}
        handleClose={() => setShowModal(false)}
      />
    </div>
  );
};

export const DashPosts = memo(DashPost);
