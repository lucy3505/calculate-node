import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useLocation } from "react-router-dom";
type ITab = "profile" | "";

export function useSearchUrl<T extends string>(
  defaultValue: T,
  key: string
): T {
  const dispatch = useDispatch();
  const [urlKey, setUrlKey] = useState<T>(defaultValue);
  const location = useLocation();
  useEffect(() => {
    const urlParams: URLSearchParams = new URLSearchParams(location.search);
    const keyFromUrl = urlParams.get(key) as T;
    if (keyFromUrl) {
      console.log(keyFromUrl);

      setUrlKey(keyFromUrl);
    }
  }, [location.search]);

  return urlKey;
}
