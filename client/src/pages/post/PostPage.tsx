import React, { FC, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../redux/store";
import { IPost, clearPosts, getPosts } from "../../redux/posts/postSlice";
import { Button } from "flowbite-react";
import { CallToAction } from "../../components/CallToAction";
import { CommentSection } from "../../components/CommentSection";
import { PostCard } from "./PostCard";

export const PostPage: FC = () => {
  const { postSlug } = useParams<{ postSlug: string }>();
  const dispatch = useAppDispatch();
  const { posts, loading, error, recentPosts } = useAppSelector(
    (state) => state.post
  );

  const post = posts[0];
  useEffect(() => {
    dispatch(clearPosts());
    console.log(postSlug);
    dispatch(getPosts({ slug: postSlug }));
    dispatch(getPosts({ type: "recent", limit: "3" }));
    return () => {
      dispatch(clearPosts());
    };
  }, [postSlug]);
  if (!post) return <div>Loading...</div>;

  return (
    <main className="p-3 flex flex-col max-w-6xl mx-auto min-h-screen">
      <h1 className="text-3xl mt-10 p-3 text-center font-serial max-w-2xl mx-auto lg:text-4xl">
        {post && post.title}
      </h1>
      <Link
        to={`/search?category=${post && post.category}`}
        className="self-center mt-5"
      >
        <Button color="gray" pill size="xs">
          {post.category}
        </Button>
      </Link>
      <img
        src={post && post.image}
        alt={post && post.title}
        className="mt-10 p-3 max-h-[600px] w-full object-cover"
      />
      <div className="flex justify-between p-3 border-b border-slate-500 mx-auto w-full max-w-2xl text-xs">
        <span>{post && new Date(post.createAt).toLocaleString()}</span>
        <span className="italic">
          {(post.content.length / 1000).toFixed(0)} mins read
        </span>
      </div>
      <div
        dangerouslySetInnerHTML={{ __html: post && post.content }}
        className="p-3 mx-auto w-full post-content"
      ></div>
      <div className="max-w-4xl mx-auto w-full">
        <CallToAction />
      </div>
      <CommentSection postId={post._id} />
      <div className="flex flex-col justify-center items-center mb-5">
        <h1 className="text-xl mt-5"> Recent articles</h1>
        <div className="flex flex-wrap gap-5 mt-5 justify-center">
          {recentPosts?.map((post: IPost) => (
            <PostCard key={post._id} post={post} />
          ))}
        </div>
      </div>
    </main>
  );
};
