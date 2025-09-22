import express from "express";
import {
  createBlog,
  getAllBlogs,
  getBlogById,
  updateBlog,
  deleteBlog,
} from "../controller/Blog.controller.js";

const router = express.Router();

router.post("/", createBlog); // Create (protected)
router.get("/", getAllBlogs); // Read all (public)
router.get("/:id", getBlogById); // Read single (public)
router.put("/:id", updateBlog); // Update (protected, only author)
router.delete("/:id", deleteBlog); // Delete (protected, only author)

export default router;
