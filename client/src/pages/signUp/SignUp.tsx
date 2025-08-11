import { Alert, Button, Label, Spinner, TextInput } from "flowbite-react";
import { ChangeEvent, FC, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import OAuth from "../../components/OAuth.js";
import React from "react";
import { useAppDispatch, useAppSelector } from "../../redux/store.js";
import {
  clearSignUpState,
  postSignIn,
  postSignUp,
  setError,
} from "../../redux/user/userSlice.js";

export type ISignUpForm = {
  username?: string;
  password?: string;
  email?: string;
} | null;
export const SignUp: FC = () => {
  const [formData, setFormDate] = useState<ISignUpForm>(null);
  const dispatch = useAppDispatch();
  const {
    loading,
    error: errorMessage,
    signUpSuccess,
  } = useAppSelector((state) => state.user);
  const navigate = useNavigate();
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormDate({ ...formData, [e.target.id]: e.target.value.trim() });
    console.log(formData);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { username, password, email } = formData || {};
    if (!password || !username || !email) {
      return dispatch(setError("please fill all fields"));
    }
    dispatch(postSignUp(formData));
  };
  useEffect(() => {
    if (signUpSuccess) {
      navigate("/sign-in");
    }
  }, [signUpSuccess]);
  useEffect(() => {
    return () => {
      dispatch(clearSignUpState());
    };
  }, []);

  return (
    <div className="min-h-screen mt-20">
      <div className="flex p-3 max-w-3xl mx-auto flex-col md:flex-row md:items-center gap-5">
        {/**left side */}
        <div className="flex-1">
          <Link to="/" className="text-4xl font-bold dark:text-white">
            <span className="px-2 py-1 bg-gradient-to-r from-green-500 via-green-500 to-yellow-200 text-white rounded-lg">
              Love
            </span>
            Matters
          </Link>
          <p className="text-sm mt-5">
            This is a demo project. you can sign up with your email and password
            or with Google.
          </p>
        </div>
        {/**right side */}
        <div className="flex-1">
          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <div>
              <Label
                value="Your username"
                className="text-green-600 text-1xl"
              />
              <TextInput
                type="text"
                placeholder="Username"
                id="username"
                onChange={handleChange}
                color="success"
              />
            </div>
            <div>
              <Label value="Your email" className="text-green-600 text-1xl" />
              <TextInput
                type="email"
                placeholder="name@company.com"
                id="email"
                onChange={handleChange}
                color="success"
              />
            </div>
            <div>
              <Label
                value="Your password"
                className="text-green-600 text-1xl"
              />
              <TextInput
                type="password"
                placeholder="Password"
                id="password"
                color="success"
                onChange={handleChange}
              />
            </div>
            <Button
              gradientDuoTone="tealToLime"
              type="submit"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Spinner size="sm" />
                  <span className="pl-3">loading...</span>
                </>
              ) : (
                "Sign up"
              )}
            </Button>
            <OAuth />
            <div className="flex gap-2 text-sm mt-5">
              <span>Have an account?</span>
              <Link to="/sign-in" className="text-green-500">
                Sign in
              </Link>
            </div>
            {errorMessage && (
              <Alert className="mt-5" color="failure">
                {errorMessage}
              </Alert>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};
