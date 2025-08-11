import { Sidebar } from "flowbite-react";
import React, { FC } from "react";
import {
  HiAnnotation,
  HiArrowSmRight,
  HiChartBar,
  HiChartPie,
  HiDocument,
  HiOutlineUserGroup,
  HiUser,
} from "react-icons/hi";
import { useSearchUrl } from "../../hooks/useSearchUrl";
import { ITab } from "./Dashboard";
import { Link } from "react-router-dom";
import { postSignOut } from "../../redux/user/userSlice";
import { useAppDispatch, useAppSelector } from "../../redux/store";
import { current } from "@reduxjs/toolkit";

export const DashSidebar: FC = () => {
  const tab = useSearchUrl<ITab>("", "tab");
  const dispatch = useAppDispatch();
  const { currentUser } = useAppSelector((state) => state.user);
  const handleSignOut = () => {
    dispatch(postSignOut(null));
  };

  return (
    <Sidebar className="w-full md:w-56">
      <Sidebar.Items>
        <Sidebar.ItemGroup className="flex flex-col gap-1">
          <Link to="/dashboard?tab=profile">
            <Sidebar.Item
              active={tab === "profile"}
              icon={HiUser}
              label={currentUser?.isAdmin ? "Admin" : "User"}
              labelColor="dark"
              as="div"
            >
              Profile
            </Sidebar.Item>
          </Link>
          {currentUser?.isAdmin && (
            <>
              <Link to="/dashboard?tab=dashboard">
                <Sidebar.Item
                  active={tab === "dashboard" || !tab}
                  icon={HiChartPie}
                  as="div"
                >
                  Dashboard
                </Sidebar.Item>
              </Link>
              <Link to="/dashboard?tab=posts">
                <Sidebar.Item
                  active={tab === "posts"}
                  icon={HiDocument}
                  as="div"
                >
                  Posts
                </Sidebar.Item>
              </Link>
              <Link to="/dashboard?tab=users">
                <Sidebar.Item
                  active={tab === "users"}
                  icon={HiOutlineUserGroup}
                  as="div"
                >
                  Users
                </Sidebar.Item>
              </Link>
              <Link to="/dashboard?tab=comments">
                <Sidebar.Item
                  active={tab === "comments"}
                  icon={HiAnnotation}
                  as="div"
                >
                  Comments
                </Sidebar.Item>
              </Link>
            </>
          )}

          <Sidebar.Item
            icon={HiArrowSmRight}
            className="cursor-pointer"
            onClick={() => handleSignOut()}
          >
            Sign Out
          </Sidebar.Item>
        </Sidebar.ItemGroup>
      </Sidebar.Items>
    </Sidebar>
  );
};
