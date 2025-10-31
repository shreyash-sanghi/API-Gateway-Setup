import { ErrorHandler } from './errorHandler.js';

const asyncHandler = (fn) => (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch((error) => {
        // Log the error with context
        console.error('Async handler error:', {
            error: error.message,
            stack: error.stack,
            url: req.originalUrl,
            method: req.method,
            user: req.user?.id,
        });

        // Handle service-specific errors
        if (error.code === 'ECONNREFUSED') {
            const serviceName = error.serviceName || 'Service';
            return ErrorHandler.serviceUnavailable(res, serviceName);
        }

        // Handle proxy errors with status codes
        if (error.status) {
            return ErrorHandler.sendError(res, error.status, error.message, error.data);
        }

        // Handle validation errors
        if (error.name === 'ValidationError') {
            return ErrorHandler.validationError(res, 'Validation failed', error.details);
        }

        // Handle authentication errors
        if (error.name === 'UnauthorizedError' || error.status === 401) {
            return ErrorHandler.unauthorized(res, error.message);
        }

        // Handle authorization errors
        if (error.name === 'ForbiddenError' || error.status === 403) {
            return ErrorHandler.forbidden(res, error.message);
        }

        // Handle not found errors
        if (error.name === 'NotFoundError' || error.status === 404) {
            return ErrorHandler.notFound(res, error.message);
        }

        // Default to internal server error
        return ErrorHandler.internalError(res, error.message, error.stack);
    });
};

export default asyncHandler;