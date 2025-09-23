import Blogs from "../model/Blogs.model.js";
import jwt from "jsonwebtoken";

/**
 * CREATE BLOG
 */
export const createBlog = async (req, res) => {
  const { title, content } = req.body;
  const token = req.cookies?.token;
  console.log(token);
  

  let userId;
  try {
    userId = jwt.verify(token, process.env.JWT_SECRET)?.id;
  } catch (err) {
    return res.status(401).json({ message: "Invalid or missing token" });
  }

  if (!title || !content) {
    return res.status(400).json({ message: "All fields required" });
  }

  try {
    const blog = new Blogs({
      authorId: userId,
      title,
      content,
    });

    await blog.save();

    return res.status(201).json({
      message: "Blog created successfully",
      blog,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

/**
 * READ ALL BLOGS (with pagination, public)
 */
export const getAllBlogs = async (req, res) => {
  const { page = 1, limit = 10 } = req.query; // default: page 1, 10 blogs per page

  try {
    const blogs = await Blogs.find()
      .sort({ createdAt: -1 }) // newest first
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Blogs.countDocuments();

    return res.json({
      total,
      page: Number(page),
      limit: Number(limit),
      blogs,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

/**
 * READ SINGLE BLOG (public)
 */
export const getBlogById = async (req, res) => {
  try {
    const blog = await Blogs.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    return res.json(blog);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

/**
 * UPDATE BLOG (only author can update)
 */
export const updateBlog = async (req, res) => {
  const { title, content } = req.body;
  const token = req.cookies?.token;

  let userId;
  try {
    userId = jwt.verify(token, process.env.JWT_SECRET)?.id;
  } catch (err) {
    return res.status(401).json({ message: "Invalid or missing token" });
  }

  try {
    const blog = await Blogs.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    if (blog.authorId.toString() !== userId) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    blog.title = title || blog.title;
    blog.content = content || blog.content;

    await blog.save();

    return res.json({
      message: "Blog updated successfully",
      blog,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

/**
 * DELETE BLOG (only author can delete)
 */
export const deleteBlog = async (req, res) => {
  const token = req.cookies?.token;

  let userId;
  try {
    userId = jwt.verify(token, process.env.JWT_SECRET)?.id;
  } catch (err) {
    return res.status(401).json({ message: "Invalid or missing token" });
  }

  try {
    const blog = await Blogs.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    if (blog.authorId.toString() !== userId) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    await blog.deleteOne();

    return res.json({ message: "Blog deleted successfully" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};
