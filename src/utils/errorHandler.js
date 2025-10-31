
/**
 * Error Handler Utility
 * Provides standardized error handling and response formatting
 */
export class ErrorHandler {
    /**
     * HTTP Status Codes
     */
    static StatusCode = {
        // Success
        OK: 200,
        CREATED: 201,
        ACCEPTED: 202,
        NO_CONTENT: 204,

        // Client Errors
        BAD_REQUEST: 400,
        UNAUTHORIZED: 401,
        FORBIDDEN: 403,
        NOT_FOUND: 404,
        METHOD_NOT_ALLOWED: 405,
        CONFLICT: 409,
        UNPROCESSABLE_ENTITY: 422,
        TOO_MANY_REQUESTS: 429,

        // Server Errors
        INTERNAL_SERVER_ERROR: 500,
        NOT_IMPLEMENTED: 501,
        BAD_GATEWAY: 502,
        SERVICE_UNAVAILABLE: 503,
    };

    /**
     * Error Messages
     */
    static Messages = {
        SUCCESS: 'Success',
        CREATED: 'Resource created successfully',
        UPDATED: 'Resource updated successfully',
        DELETED: 'Resource deleted successfully',
        NOT_FOUND: 'Resource not found',
        UNAUTHORIZED: 'Unauthorized access',
        FORBIDDEN: 'Access forbidden',
        VALIDATION_ERROR: 'Validation error',
        INTERNAL_ERROR: 'Internal server error',
        BAD_REQUEST: 'Bad request',
        CONFLICT: 'Resource conflict',
        TOO_MANY_REQUESTS: 'Too many requests',
        SERVICE_UNAVAILABLE: 'Service unavailable',
        GATEWAY_ERROR: 'Gateway error',
        INVALID_USER_ID: 'Invalid user ID',
        USER_NOT_FOUND: 'User not found',
        ACCESS_DENIED: 'Access denied',
        INVALID_TOKEN: 'Invalid token',
        TOKEN_EXPIRED: 'Token expired',
    };

    /**
     * Get error message by key
     * @param {string} key - Message key
     * @returns {string} Error message
     */
    static getMessage(key) {
        return this.Messages[key] || 'Unknown error';
    }

    /**
     * Create a standardized error response
     * @param {Object} res - Express response object
     * @param {number} statusCode - HTTP status code
     * @param {string} message - Error message
     * @param {*} error - Error details
     * @param {Object} meta - Additional metadata
     */
    static sendError(res, statusCode, message, error = null, meta = {}) {
        const response = {
            success: false,
            error: {
                message: message || this.getMessage('INTERNAL_ERROR'),
                status: statusCode,
                ...(error && { details: error }),
            },
            timestamp: new Date().toISOString(),
            ...meta,
        };

        console.error(`Error response sent: ${statusCode} - ${message}`, {
            statusCode,
            message,
            error,
            url: res.req?.originalUrl,
            method: res.req?.method,
        });

        return res.status(statusCode).json(response);
    }

    /**
     * Send bad request error
     * @param {Object} res - Express response object
     * @param {string} message - Error message
     * @param {*} error - Error details
     */
    static badRequest(res, message = this.getMessage('BAD_REQUEST'), error = null) {
        return this.sendError(res, this.StatusCode.BAD_REQUEST, message, error);
    }

    /**
     * Send unauthorized error
     * @param {Object} res - Express response object
     * @param {string} message - Error message
     */
    static unauthorized(res, message = this.getMessage('UNAUTHORIZED')) {
        return this.sendError(res, this.StatusCode.UNAUTHORIZED, message);
    }

    /**
     * Send forbidden error
     * @param {Object} res - Express response object
     * @param {string} message - Error message
     */
    static forbidden(res, message = this.getMessage('FORBIDDEN')) {
        return this.sendError(res, this.StatusCode.FORBIDDEN, message);
    }

    /**
     * Send not found error
     * @param {Object} res - Express response object
     * @param {string} message - Error message
     */
    static notFound(res, message = this.getMessage('NOT_FOUND')) {
        return this.sendError(res, this.StatusCode.NOT_FOUND, message);
    }

    /**
     * Send conflict error
     * @param {Object} res - Express response object
     * @param {string} message - Error message
     */
    static conflict(res, message = this.getMessage('CONFLICT')) {
        return this.sendError(res, this.StatusCode.CONFLICT, message);
    }

    /**
     * Send validation error
     * @param {Object} res - Express response object
     * @param {string} message - Error message
     * @param {Array} errors - Validation errors
     */
    static validationError(res, message = this.getMessage('VALIDATION_ERROR'), errors = []) {
        return this.sendError(res, this.StatusCode.BAD_REQUEST, message, { errors });
    }

    /**
     * Send internal server error
     * @param {Object} res - Express response object
     * @param {string} message - Error message
     * @param {*} error - Error details
     */
    static internalError(res, message = this.getMessage('INTERNAL_ERROR'), error = null) {
        return this.sendError(res, this.StatusCode.INTERNAL_SERVER_ERROR, message, error);
    }

    /**
     * Send service unavailable error
     * @param {Object} res - Express response object
     * @param {string} serviceName - Name of the unavailable service
     */
    static serviceUnavailable(res, serviceName = 'Service') {
        const message = `${serviceName} is currently unavailable`;
        return this.sendError(res, this.StatusCode.SERVICE_UNAVAILABLE, message);
    }

    /**
     * Send gateway error
     * @param {Object} res - Express response object
     * @param {string} message - Error message
     * @param {*} error - Error details
     */
    static gatewayError(res, message = this.getMessage('GATEWAY_ERROR'), error = null) {
        return this.sendError(res, this.StatusCode.BAD_GATEWAY, message, error);
    }

    /**
     * Send too many requests error
     * @param {Object} res - Express response object
     * @param {string} message - Error message
     */
    static tooManyRequests(res, message = this.getMessage('TOO_MANY_REQUESTS')) {
        return this.sendError(res, this.StatusCode.TOO_MANY_REQUESTS, message);
    }

    /**
     * Handle service proxy errors
     * @param {Object} res - Express response object
     * @param {Error} error - Error object
     * @param {string} serviceName - Name of the service
     */
    static handleServiceError(res, error, serviceName = 'Service') {
        console.error(`Service error for ${serviceName}:`, {
            error: error.message,
            status: error.status,
            service: serviceName,
        });

        if (error.code === 'ECONNREFUSED') {
            return this.serviceUnavailable(res, serviceName);
        }

        if (error.status) {
            // Forward the error response from the service
            return this.sendError(res, error.status, error.message, error.data);
        }

        return this.gatewayError(res, `Failed to communicate with ${serviceName} service`, error.message);
    }

    /**
     * Handle validation errors
     * @param {Object} res - Express response object
     * @param {Array} errors - Validation errors
     */
    static handleValidationErrors(res, errors) {
        return this.validationError(res, 'Validation failed', errors);
    }

    /**
     * Handle authentication errors
     * @param {Object} res - Express response object
     * @param {string} message - Error message
     */
    static handleAuthError(res, message = this.getMessage('UNAUTHORIZED')) {
        return this.unauthorized(res, message);
    }

    /**
     * Handle authorization errors
     * @param {Object} res - Express response object
     * @param {string} message - Error message
     */
    static handleAuthorizationError(res, message = this.getMessage('FORBIDDEN')) {
        return this.forbidden(res, message);
    }

    /**
     * Handle not found errors
     * @param {Object} res - Express response object
     * @param {string} resource - Resource name
     */
    static handleNotFoundError(res, resource = 'Resource') {
        return this.notFound(res, `${resource} not found`);
    }

    /**
     * Handle conflict errors
     * @param {Object} res - Express response object
     * @param {string} resource - Resource name
     */
    static handleConflictError(res, resource = 'Resource') {
        return this.conflict(res, `${resource} already exists`);
    }
} 