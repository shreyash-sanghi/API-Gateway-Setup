
export const errorHandler = (err, req, res, next) => {
    const { method, url, ip } = req;
    // Default error
    let error = {
        message: 'Internal Server Error',
        status: 500,
    };

    // Handle specific error types
    if (err.name === 'ValidationError') {
        error = {
            message: 'Validation Error',
            status: 400,
            details: err.details,
        };
    } else if (err.name === 'UnauthorizedError') {
        error = {
            message: 'Unauthorized',
            status: 401,
        };
    } else if (err.name === 'ForbiddenError') {
        error = {
            message: 'Forbidden',
            status: 403,
        };
    } else if (err.name === 'NotFoundError') {
        error = {
            message: 'Resource Not Found',
            status: 404,
        };
    } else if (err.name === 'ConflictError') {
        error = {
            message: 'Resource Conflict',
            status: 409,
        };
    } else if (err.code === 'ECONNREFUSED') {
        error = {
            message: 'Service Unavailable',
            status: 503,
        };
    } else if (err.status) {
        error = {
            message: err.message || 'Error',
            status: err.status,
        };
    }

    // Send error response
    res.status(error.status).json({
        success: false,
        error: {
            message: error.message,
            status: error.status,
            ...(error.details && { details: error.details }),
            ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
        },
        timestamp: new Date().toISOString(),
    });
}; 