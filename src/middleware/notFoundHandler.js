
export const notFoundHandler = (req, res) => {
    res.status(404).json({
        success: false,
        error: {
            message: `Route ${req.originalUrl} not found`,
            status: 404,
        },
        timestamp: new Date().toISOString(),
    });
}; 