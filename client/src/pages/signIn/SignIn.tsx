import { Alert, Button, Label, Spinner, TextInput } from "flowbite-react";
import { ChangeEvent, FormEventHandler, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  postSignIn,
  signInFailure,
  signInStart,
  signInSuccess,
} from "../../redux/user/userSlice";
import { useDispatch, useSelector } from "react-redux";
import OAuth from "../../components/OAuth";
import React from "react";
import { useAppDispatch, useAppSelector } from "../../redux/store";

export interface IFormData {
  email?: string;
  password?: string;
}

export const SignIn: React.FC = () => {
  const [formData, setFormDate] = useState<IFormData>({});
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const {
    loading,
    error: errorMessage,
    currentUser,
  } = useAppSelector((state) => state.user);
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormDate({ ...formData, [e.target.id]: e.target.value.trim() });
    console.log(formData);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { password, email } = formData;
    if (!password || !email) {
      // return setErrorMessage("please fill all fields");
      return dispatch(signInFailure("please fill all fields"));
    }
    dispatch(postSignIn(formData));
  };

  useEffect(() => {
    if (currentUser) {
      navigate("/");
    }
  }, [currentUser]);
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
            This is a demo project. you can sign in with your email and password
            or with Google.
          </p>
        </div>
        {/**right side */}
        <div className="flex-1">
          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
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
                placeholder="*******"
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
                "Sign In"
              )}
            </Button>
            <OAuth />
            <div className="flex gap-2 text-sm mt-5">
              <span>Dont Have an account?</span>
              <Link to="/sign-up" className="text-green-500">
                Sign up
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
