import { Button } from "flowbite-react";
import { AiFillGoogleCircle } from "react-icons/ai";
import { getGoogleSignIn } from "../redux/user/userSlice";
import React from "react";
import { useAppDispatch } from "../redux/store.js";

export default function OAuth() {
  const dispatch = useAppDispatch();
  const handleGoogleClick = async () => {
    dispatch(getGoogleSignIn({}));
  };

  return (
    <Button
      type="button"
      gradientDuoTone="redToYellow"
      outline
      onClick={handleGoogleClick}
    >
      <div className="flex justify-center items-center">
        <AiFillGoogleCircle className="w-6 h-6 mr-2" />
        <span>Continue with Google</span>
      </div>
    </Button>
  );
}
