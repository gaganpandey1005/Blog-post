import Blogs from "../model/Blogs.model.js";
import jwt from "jsonwebtoken";

// Create a new blog post
export const createBlog = async (req, res) => {
  const { title, content } = req.body;
  const token = req.cookies?.token;

  let userId;
  try {
    // Verify JWT token and extract user ID
    userId = jwt.verify(token, process.env.JWT_SECRET)?.id;
  } catch (err) {
    // Token is invalid or missing
    return res.status(401).json({ message: "Invalid or missing token" });
  }

  // Check for required fields
  if (!title || !content) {
    return res.status(400).json({ message: "All fields required" });
  }

  try {
    // Create and save new blog
    const blog = new Blogs({
      authorId: userId,
      title,
      content,
    });

    await blog.save();

    // Respond with success and created blog
    return res.status(201).json({
      message: "Blog created successfully",
      blog,
    });
  } catch (err) {
    // Handle server error
    console.error(err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

/**
 * READ ALL BLOGS (with pagination, public)
 * Returns paginated list of all blogs.
 */
export const getAllBlogs = async (req, res) => {
  const { page = 1, limit = 10 } = req.query; // default: page 1, 10 blogs per page

  try {
    // Fetch blogs with pagination and sort by newest first
    const blogs = await Blogs.find()
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit) //page --> 2 and limit--> 10 then skip 10 (1*10)
      .limit(Number(limit));

    // Get total count for pagination
    const total = await Blogs.countDocuments();

    // Respond with blogs and pagination info
    return res.json({
      total,
      page: Number(page),
      limit: Number(limit),
      blogs,
    });
  } catch (err) {
    // Handle server error
    console.error(err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

/**
 * READ SINGLE BLOG (public)
 * Returns a single blog by its ID.
 */
export const getBlogById = async (req, res) => {
  try {
    // Find blog by ID
    const blog = await Blogs.findById(req.params.id);

    if (!blog) {
      // Blog not found
      return res.status(404).json({ message: "Blog not found" });
    }

    // Respond with found blog
    return res.json(blog);
  } catch (err) {
    // Handle server error
    console.error(err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

/**
 * UPDATE BLOG (only author can update)
 * Updates a blog post. Only the author can update.
 */
export const updateBlog = async (req, res) => {
  const { title, content } = req.body;
  const token = req.cookies?.token;

  let userId;
  try {
    // Verify JWT token and extract user ID
    userId = jwt.verify(token, process.env.JWT_SECRET)?.id;
  } catch (err) {
    // Token is invalid or missing
    return res.status(401).json({ message: "Invalid or missing token" });
  }

  try {
    // Find blog by ID
    const blog = await Blogs.findById(req.params.id);

    if (!blog) {
      // Blog not found
      return res.status(404).json({ message: "Blog not found" });
    }

    // Check if current user is the author
    if (blog.authorId.toString() !== userId) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    // Update blog fields if provided
    blog.title = title || blog.title;
    blog.content = content || blog.content;

    await blog.save();

    // Respond with updated blog
    return res.json({
      message: "Blog updated successfully",
      blog,
    });
  } catch (err) {
    // Handle server error
    console.error(err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

/**
 * DELETE BLOG (only author can delete)
 * Deletes a blog post. Only the author can delete.
 */
export const deleteBlog = async (req, res) => {
  const token = req.cookies?.token;

  let userId;
  try {
    // Verify JWT token and extract user ID
    userId = jwt.verify(token, process.env.JWT_SECRET)?.id;
  } catch (err) {
    // Token is invalid or missing
    return res.status(401).json({ message: "Invalid or missing token" });
  }

  try {
    // Find blog by ID
    const blog = await Blogs.findById(req.params.id);

    if (!blog) {
      // Blog not found
      return res.status(404).json({ message: "Blog not found" });
    }

    // Check if current user is the author
    if (blog.authorId.toString() !== userId) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    // Delete the blog
    await blog.deleteOne();

    // Respond with success message
    return res.json({ message: "Blog deleted successfully" });
  } catch (err) {
    // Handle server error
    console.error(err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};
