export const errorHandler = (err, req, res, next) => {
  // 1. FIRST, initialize the variable
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  // 2. THEN, use it
  res.status(statusCode);

  res.json({
    message: err.message,
    stack: process.env.NODE_ENV === "production" ? null : err.stack,
  });
};
