// src/middleware/auth.middleware.js

export const extractToken = (req, res, next) => {
    try {
        // Get token from Authorization header
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                success: false,
                message: 'Authorization token missing or invalid',
            });
        }

        // Extract token
        const token = authHeader.split(' ')[1];

        // Attach token to request object for next handler
        req.token = token;

        next();
    } catch (err) {
        console.error('Token extraction error:', err);
        return res.status(500).json({
            success: false,
            message: 'Failed to extract token',
        });
    }
};



