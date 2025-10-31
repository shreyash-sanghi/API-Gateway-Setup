import { proxyRequest } from "../utils/serviceProxy.js";

export const verifyTokenAndAttachUser = async (req, res, next) => {
  try {
    const token = req.token; 

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Token missing or unauthorized",
      });
    }

    // Verify token via Auth service
    const tokenResponse = await proxyRequest(
      "auth",
      "GET",
      "/check-token",
      null,
      { Authorization: `Bearer ${token}` }
    );

    if (!tokenResponse || tokenResponse.success === false) {
      return res.status(401).json({
        success: false,
        message: tokenResponse?.message || "Invalid or expired token",
      });
    }

    req.userId = tokenResponse?.data?.id || null;
    next();

  } catch (error) {
    console.error("Token verification middleware error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error during token verification",
    });
  }
};
