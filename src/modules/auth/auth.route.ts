import express, { Router } from "express";
import type { Request, Response } from "express";
import { loginSchema, registerSchema } from "./auth.validation.js";
import { prisma } from "../../lib/prisma.js";
import bcrypt from "bcrypt";
import { jwtService } from "../jwt/jwt.service.js";

const router: Router = Router();

// GET /me - Get current user profile (Requires Authentication)
router.get("/me", async (req: Request, res: Response) => {
  try {
    // 1. Get user ID from the request object (attached by auth middleware)
    // 2. Fetch user data from database (excluding password hash)
    // 3. Return user object
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// POST /register - Create a new user account
router.post("/register", async (req: Request, res: Response) => {
  try {
    // 1. Validate req.body (email, password, phone, name)
    const { email, password, phone, name } = registerSchema.parse(req.body);

    // 2. Check if user already exists in database
    const existingUser = await prisma.user.findUnique({
      where: { email: email },
    });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // 3. Hash the password (using bcrypt)
    const hashedPassword = await bcrypt.hash(password, 10);
    // 4. Save new user to database
    const newUser = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        phone,
        name,
      },
    });
    // 5. Generate JWT token
    const token = jwtService.generateToken({
      userId: newUser.id,
      email: newUser.email,
      number: newUser.phone ? newUser.phone : undefined,
      role: newUser.role,
    });
    // 6. Return token and user data
    res.status(201).json({ token });
  } catch (error) {
    return res.status(500).json({
      message: error instanceof Error ? error.message : "Registration failed",
    });
  }
});

// POST /login - Authenticate existing user
router.post("/login", async (req: Request, res: Response) => {
  try {
    // 1. Validate req.body (email, password)
    const { email, password } = loginSchema.parse(req.body);
    // 2. Find user in database by email
    const existingUser = await prisma.user.findUnique({
      where: { email: email },
    });
    // 3. Compare input password with stored hash (using bcrypt)
    if (!existingUser || !bcrypt.compareSync(password, existingUser.password)) {
      return res.status(401).json({
        message: "neither user found nor incorrect email/password",
      });
    }
    // 4. If match, generate JWT token
    const token = jwtService.generateToken({
      userId: existingUser.id,
      email: existingUser.email,
      number: existingUser.phone ? existingUser.phone : undefined,
      role: existingUser.role,
    });
    // last login at update
    await prisma.user.update({
      where: {
        id: existingUser.id,
      },
      data: {
        lastLoginAt: new Date(),
      },
    });

    res.status(200).json({
      token,
      message: "User Login Successfully",
    });
    // 5. Return token and user data
  } catch (error) {
    res.status(500).json({
      message: error instanceof Error ? error.message : "Login failed",
    });
  }
});

// POST /logout - Clear session or token
router.post("/logout", async (req: Request, res: Response) => {
  try {
    // If using HTTP-only cookies: clear the cookie here
    // If using pure JWT headers: handle token invalidation on the client side
    res.status(200).json({ message: "Logged out successfully" });
  } catch (error) {
    res.status(500).json({
      message: error instanceof Error ? error.message : "Logout failed",
    });
  }
});

// token
router.post("/refresh-token", async (res: Response, req: Request) => {
  try {
  } catch (error) {
    res.status(500).json({
      message: error instanceof Error ? error.message : "Refresh token failed",
    });
  }
});

// Account recovery
router.post("/forgot-password", async (res: Response, req: Request) => {
  try {
  } catch (error) {
    res.status(500).json({
      message:
        error instanceof Error ? error.message : "Forgot password failed",
    });
  }
});
router.post("/reset-password", async (res: Response, req: Request) => {
  try {
  } catch (error) {
    res.status(500).json({
      message: error instanceof Error ? error.message : "Reset password failed",
    });
  }
});

// identity verification
router.post("/verify-email/resend", async (res: Response, req: Request) => {
  try {
  } catch (error) {
    res.status(500).json({
      message:
        error instanceof Error
          ? error.message
          : "Resend verification email failed",
    });
  }
});
router.post("/verify-email/:token", async (res: Response, req: Request) => {
  try {
  } catch (error) {
    res.status(500).json({
      message: error instanceof Error ? error.message : "Verify email failed",
    });
  }
});

// users
router.put("/update-password", async (res: Response, req: Request) => {
  try {
  } catch (error) {
    res.status(500).json({
      message:
        error instanceof Error ? error.message : "Update password failed",
    });
  }
});
router.delete("/account", async (res: Response, req: Request) => {
  try {
  } catch (error) {
    res.status(500).json({
      message: error instanceof Error ? error.message : "Delete account failed",
    });
  }
});

export default router;
