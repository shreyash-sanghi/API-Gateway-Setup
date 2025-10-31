import express from "express";
import { proxyRequest } from '../utils/serviceProxy.js';
import { extractToken } from "../middleware/authMiddleware.js";
import { verifyTokenAndAttachUser } from "../middleware/verifyUserToken.js";
const router = express.Router();

router.post(
  "/create-short-url",
  extractToken,
  verifyTokenAndAttachUser, 
  async (req, res) => {
    try {
      const data = req.body;
      const token = req.token;
      const userId = req.userId; 

      const response = await proxyRequest(
        "createShort",
        "POST",
        "/create",
        { ...data, userId },
        { Authorization: `Bearer ${token}` }
      );

      return res.status(201).json({
        success: true,
        message: "Short URL created successfully",
        data: response,
      });
    } catch (error) {
      console.error("Error in /create-short-url:", error);
      return res.status(error.status || 500).json({
        success: false,
        message: error.message || "Internal server error",
      });
    }
  }
);




export default router;