// export default function Secret() {
//   return <div>Secret</div>;
// }
import React from "react";
import { SecretSidebar } from "./SecretSidebar";
import { SecretBook } from "./SecretBook";
import { useSearchUrl } from "../../hooks/useSearchUrl";

export type ISecretTab = "book" | "";

export const Secret = () => {
  const tab = useSearchUrl<ISecretTab>("", "tab");

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <div className="md:w-56">
        {/**sidebar */}

        <SecretSidebar />
      </div>
      {/**profile */}
      {tab === "book" && <SecretBook />}
      {/* {tab === "posts" && <DashPosts />}
    {tab === "users" && <DashUsers />}
    {tab === "comments" && <DashComments />}
    {tab === "dashboard" && <DashComp />} */}
    </div>
  );
};
