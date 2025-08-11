import React, { FC, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { DashSidebar } from "./DashSidebar";
import { DashProfile } from "./DashProfile";
import { useSearchUrl } from "../../hooks/useSearchUrl";
import { DashPosts } from "./DashPosts";
import { DashUsers } from "./DashUsers";
import { DashComments } from "./DashComments";
import { DashComp } from "./DashComp";

export type ITab =
  | "profile"
  | "posts"
  | "users"
  | "comments"
  | ""
  | "dashboard";

export const Dashboard: FC = () => {
  // const location = useLocation();
  // const [tab, setTab] = useState<ITab>("posts");
  // useEffect(() => {
  //   const urlParams: URLSearchParams = new URLSearchParams(location.search);
  //   const tabFromUrl: ITab = urlParams.get("tab") as ITab;
  //   console.log(tabFromUrl);
  //   if (tabFromUrl) {
  //     setTab(tabFromUrl);
  //   }
  // }, [location.search]);
  const tab = useSearchUrl<ITab>("", "tab");

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <div className="md:w-56">
        {/**sidebar */}

        <DashSidebar />
      </div>
      {/**profile */}

      {tab === "profile" && <DashProfile />}
      {tab === "posts" && <DashPosts />}
      {tab === "users" && <DashUsers />}
      {tab === "comments" && <DashComments />}
      {tab === "dashboard" && <DashComp />}
    </div>
  );
};
