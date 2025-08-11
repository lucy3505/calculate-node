import React, { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../redux/store";
import { IUserRes, clearUserInfo, getUsers } from "../../redux/user/userSlice";
import {
  ICommentRes,
  clearAllComments,
  getComments,
} from "../../redux/comment/commentSlice";
import { IPost, clearPosts, getPosts } from "../../redux/posts/postSlice";
import {
  HiAnnotation,
  HiArrowNarrowUp,
  HiDocumentText,
  HiOutlineUserGroup,
} from "react-icons/hi";
import { Button, Table } from "flowbite-react";
import { Link } from "react-router-dom";

export const DashComp = () => {
  const { currentUser, usersInfo } = useAppSelector((state) => state.user);
  const { allComments, totalComments, lastMonthComment } = useAppSelector(
    (state) => state.comment
  );
  const { posts, totalPosts, lastMonthPosts } = useAppSelector(
    (state) => state.post
  );
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(clearAllComments());
    dispatch(clearUserInfo());
    dispatch(clearPosts());
    if (currentUser?.isAdmin) {
      dispatch(getUsers({ limit: "5" }));
      dispatch(getComments({ limit: "5" }));
      dispatch(getPosts({ limit: "5" }));
    }
    return () => {
      dispatch(clearAllComments());
      dispatch(clearUserInfo());
      dispatch(clearPosts());
    };
  }, []);

  return (
    <div className="p-3 md:mx-auto">
      <div className="flex-wrap flex gap-4 justify-center">
        <div className="flex flex-col p-3 dark:bg-slate-800 gap-4 md:w-72 w-full rounded-md shadow-md ">
          <div className="flex justify-between">
            <div className="">
              <h3 className="tex-gray-500 text-md uppercase">Total Users</h3>
              <p className="text-2xl">{usersInfo.totalUsers}</p>
            </div>
            <HiOutlineUserGroup className="bg-teal-600 text-white rounded-full text-5xl p-3 shadow-lg" />
          </div>
          <div className="flex gap-2 text-sm">
            <span className="text-green-500 flex items-center">
              <HiArrowNarrowUp />
              {usersInfo.lastMonthUsers}
            </span>
            <div className="text-gray-500">Last Month</div>
          </div>
        </div>
        <div className="flex flex-col p-3 dark:bg-slate-800 gap-4 md:w-72 w-full rounded-md shadow-md ">
          <div className="flex justify-between">
            <div className="">
              <h3 className="tex-gray-500 text-md uppercase">Total Comments</h3>
              <p className="text-2xl">{totalComments}</p>
            </div>
            <HiAnnotation className="bg-indigo-600 text-white rounded-full text-5xl p-3 shadow-lg" />
          </div>
          <div className="flex gap-2 text-sm">
            <span className="text-green-500 flex items-center">
              <HiArrowNarrowUp />
              {lastMonthComment}
            </span>
            <div className="text-gray-500">Last Month</div>
          </div>
        </div>
        <div className="flex flex-col p-3 dark:bg-slate-800 gap-4 md:w-72 w-full rounded-md shadow-md ">
          <div className="flex justify-between">
            <div className="">
              <h3 className="tex-gray-500 text-md uppercase">Total Post</h3>
              <p className="text-2xl">{totalPosts}</p>
            </div>
            <HiDocumentText className="bg-lime-600 text-white rounded-full text-5xl p-3 shadow-lg" />
          </div>
          <div className="flex gap-2 text-sm">
            <span className="text-green-500 flex items-center">
              <HiArrowNarrowUp />
              {lastMonthPosts}
            </span>
            <div className="text-gray-500">Last Month</div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-4 py-3 mx-auto justify-center">
        <div className="flex flex-col w-full md:w-auto shadow-md p-2 rounded-md dark:bg-gray-800">
          <div className="flex justify-between p-3 text-sm font-semibold">
            <h1 className="text-center p-2">Recent users</h1>{" "}
            <Link to="/dashboard?tab=users">
              <Button outline gradientDuoTone="tealToLime">
                See all
              </Button>
            </Link>
          </div>
          <Table hoverable>
            <Table.Head>
              <Table.HeadCell>User image</Table.HeadCell>
              <Table.HeadCell>Username</Table.HeadCell>
            </Table.Head>
            {usersInfo.users &&
              usersInfo.users.map((user: IUserRes) => (
                <Table.Body className="divide-y" key={user._id}>
                  <Table.Row className="bg-white dark:border-gray-700 dark:bg-gray-800">
                    <Table.Cell>
                      <img
                        src={user.profilePicture}
                        alt={user.username}
                        className="w-10 h-10  bg-grey-500 rounded-full"
                      />
                    </Table.Cell>
                    <Table.Cell>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {user.username}
                      </span>
                    </Table.Cell>
                  </Table.Row>
                </Table.Body>
              ))}
          </Table>
        </div>

        <div className="flex flex-col w-full md:w-auto shadow-md p-2 rounded-md dark:bg-gray-800">
          <div className="flex justify-between p-3 text-sm font-semibold">
            <h1 className="text-center p-2">Recent comments</h1>
            <Link to="/dashboard?tab=comments">
              <Button outline gradientDuoTone="tealToLime">
                See all
              </Button>
            </Link>
          </div>
          <Table hoverable>
            <Table.Head>
              <Table.HeadCell>Comment content</Table.HeadCell>
              <Table.HeadCell>Likes</Table.HeadCell>
            </Table.Head>
            {allComments &&
              allComments.map((c: ICommentRes) => (
                <Table.Body className="divide-y" key={c._id}>
                  <Table.Row className="bg-white dark:border-gray-700 dark:bg-gray-800">
                    <Table.Cell className="w-96">
                      <p className="line-clamp-2">{c.content}</p>
                    </Table.Cell>
                    <Table.Cell>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {c.numberOfLikes}
                      </span>
                    </Table.Cell>
                  </Table.Row>
                </Table.Body>
              ))}
          </Table>
        </div>

        <div className="flex flex-col w-full md:w-auto shadow-md p-2 rounded-md dark:bg-gray-800">
          <div className="flex justify-between p-3 text-sm font-semibold">
            <h1 className="text-center p-2">Recent posts</h1>
            <Link to="/dashboard?tab=posts">
              <Button outline gradientDuoTone="tealToLime">
                See all
              </Button>
            </Link>
          </div>
          <Table hoverable>
            <Table.Head>
              <Table.HeadCell>Post image</Table.HeadCell>
              <Table.HeadCell>Post Title</Table.HeadCell>
              <Table.HeadCell>Category</Table.HeadCell>
            </Table.Head>
            {posts &&
              posts.map((post: IPost) => (
                <Table.Body className="divide-y" key={post._id}>
                  <Table.Row className="bg-white dark:border-gray-700 dark:bg-gray-800">
                    <Table.Cell>
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-14 h-10  bg-grey-500 rounded-md"
                      />
                    </Table.Cell>
                    <Table.Cell>
                      <span className="w-96">{post.title}</span>
                    </Table.Cell>
                    <Table.Cell>
                      <span className="w-5">{post.category}</span>
                    </Table.Cell>
                  </Table.Row>
                </Table.Body>
              ))}
          </Table>
        </div>
      </div>
    </div>
  );
};
