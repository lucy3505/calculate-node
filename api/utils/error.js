export const errorHandler = (statusCode, message) => {
  console.log("error");
  const error = new Error();
  error.message = error.statusCode = statusCode;
  error.message = message;
  return error;
};
