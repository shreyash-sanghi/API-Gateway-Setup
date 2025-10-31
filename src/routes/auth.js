import express from 'express';
import { proxyRequest } from '../utils/serviceProxy.js';
import { extractToken } from '../middleware/authMiddleware.js';
const router = express.Router();


// Login route
router.post('/login', async (req, res) => {
    try {

        const { email, password } = req.body;
        // Forward to auth service
        const response = await proxyRequest('auth', 'POST', '/login', {
            email,
            password,
        });
        res.status(200).json({
            success: true,
            message: 'Login successful',
            data: response,
            timestamp: new Date().toISOString(),
        });
    } catch (error) {
        console.error('Login error:', error);

        if (error.status) {
            return res.status(error.status).json({
                success: false,
                error: {
                    message: error.message || 'Login failed',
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
});
// Register route
router.post('/register', async (req, res) => {
    try {
        console.log("call..");
        // Forward to auth service
        const response = await proxyRequest('auth', 'POST', '/create', req.body);
        res.status(201).json({
            success: true,
            message: 'Registration successful',
            data: response,
            timestamp: new Date().toISOString(),
        });
    } catch (error) {
        console.error('Registration error:', error);

        if (error.status) {
            return res.status(error.status).json({
                success: false,
                error: {
                    message: error.message || 'Registration failed',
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
});

// Verify token route
router.get('/verify', extractToken, async (req, res) => {
    try {
        const token = req.token;

        // Forward to Auth Service (with token)
        const response = await proxyRequest('auth', 'GET', '/check-token', null, {
            Authorization: `Bearer ${token}`,
        });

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
});


export default router; 