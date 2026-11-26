import express from "express";
import { register, login, getAllUsers } from "../controllers/authController";
import {
  getGuitars,
  addGuitar,
  getGuitarById,
  updateGuitar,
  deleteGuitar,
} from "../controllers/guitarController";
import {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
} from "../controllers/orderController";
import { verifyToken, isAdmin } from "../middlewares/auth";
import { upload } from "../middlewares/upload";

const router = express.Router();

// Auth Routes
router.post("/register", register);
router.post("/login", login);

// User Routes (Admin Only) - Lihat semua data user
router.get("/users", verifyToken, isAdmin, getAllUsers);

// Guitar Routes (Public/User) - Search, filter, dan detail
router.get("/guitars", verifyToken, getGuitars);
router.get("/guitars/:id", verifyToken, getGuitarById);

// Guitar Routes (Admin Only) - Tambah, update, dan hapus gitar
router.post(
  "/guitars",
  verifyToken,
  isAdmin,
  upload.single("image"),
  addGuitar,
);
router.put(
  "/guitars/:id",
  verifyToken,
  isAdmin,
  upload.single("image"),
  updateGuitar,
);
router.delete("/guitars/:id", verifyToken, isAdmin, deleteGuitar);

// Order Routes (User) - Buat pesanan & lihat riwayat sendiri
router.post("/orders", verifyToken, createOrder);
router.get("/orders/my", verifyToken, getMyOrders);

// Order Routes (Admin Only) - Lihat semua pesanan & konfirmasi status
router.get("/orders", verifyToken, isAdmin, getAllOrders);
router.put("/orders/:id/status", verifyToken, isAdmin, updateOrderStatus);

export default router;
