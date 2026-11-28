import multer from "multer";
import { RequestHandler } from "express";
const storage = multer.memoryStorage();
export const upload = multer({ storage });

const profileImageUpload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, callback) => {
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.mimetype)) {
      callback(
        new Error("Foto profil harus berformat JPEG, PNG, atau WebP"),
        false,
      );
      return;
    }
    callback(null, true);
  },
});

export const uploadProfileImage: RequestHandler = (req, res, next) => {
  profileImageUpload.single("profile_image")(req, res, (error?: Error) => {
    if (error) {
      return res.status(400).json({ message: error.message });
    }
    next();
  });
};
