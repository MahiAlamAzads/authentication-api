import express, { Router } from "express";
import authRouter from "./auth/auth.route.js";

const router: Router = Router();

router.use("/", authRouter);

export default router;
