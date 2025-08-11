import { useDispatch } from "react-redux";
import { setGlobalError } from "../redux/global/globalSlice";
import { useAppDispatch } from "../redux/store";

export const useRequest = (dispatch: any) => {
  return async (url: string, options?: any) => {
    try {
      const response = await fetch(url, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
        ...options,
      });
      const data = await response.json();

      return data;
    } catch (error: any) {
      console.log(error);

      dispatch(setGlobalError(error.message));
    }
  };
};
