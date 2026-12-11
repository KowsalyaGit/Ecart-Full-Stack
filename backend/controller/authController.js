import User from "../models/user.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { isAuthenticatedUser } from "../middleware/auth.js";

export const registerUser = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    //1. Valiadate the input
    if (!name?.trim() || !email?.trim() || !password.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please enter name, email and password",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters",
      });
    }

    //2. Normalize the email

    const normalizedEmail = email.trim().toLowerCase();

    //3. Check whether the user already exists

    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Email is already registered",
      });
    }

    //4. Hash the password

    const hashedPassword = await bcrypt.hash(password, 12);

    //5. Save the user in mongoDB

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
    });

    //6. Send the response

    return res.status(201).json({
      success: true,
      message: "Registration successfull",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        sucess: false,
        message: "Email is already registered",
      });
    }

    console.error("Registration Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Registration failed",
    });
  }
};

export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    //1. Validate the input
    if (!email?.trim() || !password?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please enter email and password",
      });
    }

    //2. Find the registered user
    const user = await User.findOne({
      email: email.trim().toLowerCase(),
    }).select("+password");

    if (!user) {
      return res.status(401).json({
        sucess: false,
        message: "Invalid username or password",
      });
    }

    //3. Compare the password

    const isPasswordMatched = await bcrypt.compare(password, user.password);

    if (!isPasswordMatched) {
      return res.status(400).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    //4. Generate JWT token

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_TIME || "1d",
    });

    return res.status(200).json({
      success: true,
      message: "Login Successfull",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Login Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Login failed",
    });
  }
};

export const getUserProfile = async (req, res) => {
  res.status(200).json({
    success: true,
    message: "You are authenticated",
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role,
    },
  });
};
