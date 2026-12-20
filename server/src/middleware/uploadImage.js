import multer from "multer";

const allowedMimeTypes = new Set(["image/jpeg", "image/png", "image/webp"]);

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 1,
  },
  fileFilter: (req, file, callback) => {
    if (!allowedMimeTypes.has(file.mimetype)) {
      const error = new Error("Please upload a JPG, PNG or WebP image.");
      error.status = 400;
      return callback(error);
    }
    return callback(null, true);
  },
});

export function parseItemImage(req, res, next) {
  upload.single("image")(req, res, (error) => {
    if (error) {
      if (error instanceof multer.MulterError) {
        error.status = error.code === "LIMIT_FILE_SIZE" ? 413 : 400;
      }
      return next(error);
    }
    return next();
  });
}
