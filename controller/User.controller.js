import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import Users from "../model/User.model.js";

// Register a new user
export const register = async (req, res) => {
  const { name, email, password } = req.body;
  console.log(name, email, password);

  // Validate required fields
  if (!name || !email || !password) {
    return res.status(400).json({ message: "All fields required" });
  }

  try {
    // Check if user already exists
    const existingUser = await Users.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "User Already Exists" });
    }

    // Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create new user in database
    const user = await Users.create({
      name,
      email,
      password: hashedPassword,
    });

    // Generate JWT token for the new user
    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    // Set token in HTTP-only cookie
    res.cookie("token", token, {
      httpOnly: true, // cannot be accessed by JS (good!)
      secure: process.env.NODE_ENV === "production", // cookie only sent over HTTPS in prod
      sameSite: "lax", // "lax" allows sending cookie on top-level navigation; "strict" may break cross-site logins
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    // Respond with user info and token
    return res.status(201).json({
      message: "User Created Successfully",
      user: {
        name: user.name,
        email: user.email,
      },
      token,
    });
  } catch (err) {
    // Handle server errors
    console.error(err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

// Login an existing user
export const login = async (req, res) => {
  const { email, password } = req.body;

  // Validate required fields
  if (!email || !password) {
    return res.status(400).json({ message: "All fields required" });
  }

  try {
    // Find user by email
    const user = await Users.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid Credentials" });
    }

    // Compare password with hashed password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid Credentials" });
    }

    // Generate JWT token for the user
    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    // Set token in HTTP-only cookie
    res.cookie("token", token, {
      httpOnly: true, // cannot be accessed by JS (good!)
      secure: process.env.NODE_ENV === "production", // cookie only sent over HTTPS in prod
      sameSite: "none", // "lax" allows sending cookie on top-level navigation; "strict" may break cross-site logins
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    // Respond with user info and token
    return res.status(200).json({
      message: "Login Successful",
      user: {
        name: user.name,
        email: user.email,
      },
      token,
    });
  } catch (err) {
    // Handle server errors
    console.error(err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

// Logout user by clearing the token cookie
export const logout = (req, res) => {
  res
    .cookie("token", "", { maxAge: 0, httpOnly: true, sameSite: "strict" })
    .json({ message: "Logged out successfully" });
};