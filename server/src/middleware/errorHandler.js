export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);

  const statusCode = Number(error.statusCode || error.status || 500);
  const safeStatus = statusCode >= 400 && statusCode <= 599 ? statusCode : 500;
  const message =
    safeStatus >= 500 && process.env.NODE_ENV === "production"
      ? "Internal server error"
      : error.message || "Something went wrong";

  if (safeStatus >= 500) {
    console.error(error);
  }

  return res.status(safeStatus).json({
    success: false,
    message,
  });
}
