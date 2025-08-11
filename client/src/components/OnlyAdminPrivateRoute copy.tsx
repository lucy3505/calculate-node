import React from "react";
import { Outlet, Navigate } from "react-router-dom";
import { useAppSelector } from "../redux/store";

export default function OnlyAdminPrivateRoute() {
  const { currentUser } = useAppSelector((state) => state.user);
  return currentUser?.isAdmin ? <Outlet /> : <Navigate to="/sign-in" />;
}
