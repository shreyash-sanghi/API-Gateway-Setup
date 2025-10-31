import express from "express";
import { proxyRequest } from "../utils/serviceProxy.js";
import { extractToken } from "../middleware/authMiddleware.js";
import { verifyTokenAndAttachUser } from "../middleware/verifyUserToken.js";

const router = express.Router();

router.get("/get-link",async(req,res)=>{
    try {  
          const data = req.body;
           const response = await proxyRequest('getShort', 'GET', '/get-full-url', data);
           res.status(200).json({
            success: true,
            message: 'Token is valid',
            data: response,
            timestamp: new Date().toISOString(),
        });
    } catch (error) {
                console.error('Token verification error:', error);

        if (error.status) {
            return res.status(error.status).json({
                success: false,
                error: {
                    message: error.message || 'Token verification failed',
                    status: error.status,
                },
                timestamp: new Date().toISOString(),
            });
        }

        res.status(500).json({
            success: false,
            error: {
                message: 'Internal server error',
                status: 500,
            },
            timestamp: new Date().toISOString(),
        });
    }
})

router.get("/get-all-my-url" , extractToken,
  verifyTokenAndAttachUser ,async(req,res)=>{
    try {
      const userId = req.userId;
      const response = await proxyRequest('getShort', 'GET', '/get-all-my-url', {userId:userId});
        res.status(200).json({
            success: true,
            message: 'All My url',
            data: response,
            timestamp: new Date().toISOString(),
        });

    } catch (error) {
          console.error('Token verification error:', error);

        if (error.status) {
            return res.status(error.status).json({
                success: false,
                error: {
                    message: error.message || 'Token verification failed',
                    status: error.status,
                },
                timestamp: new Date().toISOString(),
            });
        }

        res.status(500).json({
            success: false,
            error: {
                message: 'Internal server error',
                status: 500,
            },
            timestamp: new Date().toISOString(),
        });
    }
})

export default router;