export const request = async (url: string, options: any) => {
  try {
    const response = await fetch(url, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      ...options,
    });
    const data = await response.json();
    return data;
  } catch (error) {}
};
