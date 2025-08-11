import { Button, Select, TextInput } from "flowbite-react";
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../redux/store";
import {
  IPost,
  IReqObj,
  clearPosts,
  getPosts,
} from "../../redux/posts/postSlice";
import { PostCard } from "../post";

export const Search = () => {
  const { posts, loading, showMore } = useAppSelector((state) => state.post);
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [sidebarDate, setSidebarDate] = useState({
    searchTerm: "",
    sort: "desc",
    category: "uncategorized",
  });

  useEffect(() => {
    dispatch(clearPosts());
    const urlParams = new URLSearchParams(location.search);
    const searchTermFromUrl = urlParams.get("searchTerm");
    const sortFromUrl = urlParams.get("sort");
    const categoryFromUrl = urlParams.get("category");
    if (searchTermFromUrl) {
      setSidebarDate({
        ...sidebarDate,
        searchTerm: searchTermFromUrl,
        sort: sortFromUrl || "desc",
        category: categoryFromUrl || "uncategorized",
      });
    }

    dispatch(getPosts(urlParams as IReqObj));
  }, [location.search]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    if (e.target.id === "searchTerm") {
      setSidebarDate({
        ...sidebarDate,
        searchTerm: e.target.value,
      });
    }
    if (e.target.id === "sort") {
      setSidebarDate({
        ...sidebarDate,
        sort: e.target.value,
      });
    }
    if (e.target.id === "category") {
      setSidebarDate({
        ...sidebarDate,
        category: e.target.value || "uncategorized",
      });
    }
  };

  const handleShowMore = () => {
    const startIndex = posts.length.toString();
    const urlParams = new URLSearchParams(location.search);
    urlParams.set("startIndex", startIndex);

    dispatch(getPosts(urlParams as IReqObj));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const urlParams = new URLSearchParams(location.search);
    urlParams.set("searchTerm", sidebarDate.searchTerm);
    urlParams.set("sort", sidebarDate.sort);
    urlParams.set("category", sidebarDate.category);
    const searchQuery = urlParams.toString();

    navigate(`/search?${searchQuery}`);
  };

  return (
    <div className="flex flex-col md:flex-row">
      <div className="p-7 border-b md:border-r md:min-h-screen border-gray-500">
        <form className="flex flex-col gap-8" onSubmit={handleSubmit}>
          <div className="flex items-center gap-2">
            <label className="whitespace-nowrap font-semibold">
              Search Term:
            </label>
            <TextInput
              placeholder="Search..."
              id="searchTerm"
              type="text"
              value={sidebarDate.searchTerm}
              onChange={handleChange}
            />
          </div>

          <div className="flex items-center gap-2">
            <label className="font-semibold">Sort:</label>
            <Select
              onChange={handleChange}
              defaultValue={sidebarDate.sort}
              id="sort"
            >
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <label className="font-semibold">Category:</label>
            <Select
              onChange={handleChange}
              value={sidebarDate.category}
              id="category"
            >
              <option value="uncategorized">Uncategorized</option>
              <option value="javascript">JavaScript</option>
              <option value="reactjs">React.js</option>
              <option value="nextjs">Next.js</option>
            </Select>
          </div>
          <Button
            color="success"
            outline
            type="submit"
            gradientDuoTone="tealToLime"
          >
            Search
          </Button>
        </form>
      </div>
      <div className="w-full">
        <h1 className="text-3xl font-semibold sm:border-b border-gray-500 p-3 mt-5">
          Posts results
        </h1>
        <div className="p-7 flex flex-wrap gap-4">
          {!loading && posts.length === 0 && <h1>No posts found</h1>}
          {loading && <h1>Loading...</h1>}
          {!loading &&
            posts.length > 0 &&
            posts.map((post: IPost) => (
              <PostCard key={post._id} post={post}></PostCard>
            ))}
          {showMore && (
            <button
              className="text-green-500 text-lg hover:underline p-7 w-full"
              onClick={handleShowMore}
            >
              Show More
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
