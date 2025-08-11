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

import { Link } from "react-router-dom";
import { postSignOut } from "../../redux/user/userSlice";
import { useAppDispatch, useAppSelector } from "../../redux/store";
import { current } from "@reduxjs/toolkit";
import { ISecretTab } from "./SecretBook";

export const SecretSidebar: FC = () => {
  const tab = useSearchUrl<ISecretTab>("", "tab");
  const dispatch = useAppDispatch();
  const { currentUser } = useAppSelector((state) => state.user);
  const handleSignOut = () => {
    dispatch(postSignOut(null));
  };

  return (
    <Sidebar className="w-full md:w-56">
      <Sidebar.Items>
        <Sidebar.ItemGroup className="flex flex-col gap-1">
          <Link to="/dashboard?tab=book">
            <Sidebar.Item
              active={tab === "book"}
              icon={HiUser}
              // label={currentUser?.isAdmin ? "Admin" : "User"}
              labelColor="dark"
              as="div"
            >
              Book
            </Sidebar.Item>
          </Link>
        </Sidebar.ItemGroup>
      </Sidebar.Items>
    </Sidebar>
  );
};
