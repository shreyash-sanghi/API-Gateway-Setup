import { ErrorHandler } from './errorHandler.js';

/**
 * Response Handler Utility
 * Provides standardized response formatting and handling
 */
export class ResponseHandler {
    /**
     * HTTP Status Codes
     */
    static StatusCode = ErrorHandler.StatusCode;

    /**
     * Success Messages
     */
    static Messages = {
        SUCCESS: 'Success',
        CREATED: 'Resource created successfully',
        UPDATED: 'Resource updated successfully',
        DELETED: 'Resource deleted successfully',
        RETRIEVED: 'Resource retrieved successfully',
        ACTIVATED: 'Resource activated successfully',
        DEACTIVATED: 'Resource deactivated successfully',
        ENABLED: 'Resource enabled successfully',
        DISABLED: 'Resource disabled successfully',
        RESET: 'Resource reset successfully',
        CHECKED: 'Resource check completed',
    };

    /**
     * Get success message by key
     * @param {string} key - Message key
     * @returns {string} Success message
     */
    static getMessage(key) {
        return this.Messages[key] || 'Success';
    }

    /**
     * Create a standardized success response
     * @param {Object} res - Express response object
     * @param {number} statusCode - HTTP status code
     * @param {string} message - Success message
     * @param {*} data - Response data
     * @param {Object} meta - Additional metadata
     */
    static sendSuccess(res, statusCode = this.StatusCode.OK, message = this.getMessage('SUCCESS'), data = null, meta = {}) {
        const response = {
            success: true,
            message: message || this.getMessage('SUCCESS'),
            data,
            timestamp: new Date().toISOString(),
            ...meta,
        };

        return res.status(statusCode).json(response);
    }

    /**
     * Send created response
     * @param {Object} res - Express response object
     * @param {string} message - Success message
     * @param {*} data - Response data
     */
    static created(res, message = this.getMessage('CREATED'), data = null) {
        return this.sendSuccess(res, this.StatusCode.CREATED, message, data);
    }

    /**
     * Send updated response
     * @param {Object} res - Express response object
     * @param {string} message - Success message
     * @param {*} data - Response data
     */
    static updated(res, message = this.getMessage('UPDATED'), data = null) {
        return this.sendSuccess(res, this.StatusCode.OK, message, data);
    }

    /**
     * Send deleted response
     * @param {Object} res - Express response object
     * @param {string} message - Success message
     */
    static deleted(res, message = this.getMessage('DELETED')) {
        return this.sendSuccess(res, this.StatusCode.OK, message);
    }

    /**
     * Send retrieved response
     * @param {Object} res - Express response object
     * @param {string} message - Success message
     * @param {*} data - Response data
     */
    static retrieved(res, message = this.getMessage('RETRIEVED'), data = null) {
        return this.sendSuccess(res, this.StatusCode.OK, message, data);
    }

    /**
     * Send paginated response
     * @param {Object} res - Express response object
     * @param {Array} data - Response data
     * @param {Object} pagination - Pagination info
     * @param {string} message - Success message
     */
    static paginated(res, data, pagination, message = this.getMessage('SUCCESS')) {
        const response = {
            success: true,
            message: message || this.getMessage('SUCCESS'),
            data,
            pagination,
            timestamp: new Date().toISOString(),
        };

        return res.status(this.StatusCode.OK).json(response);
    }

    /**
     * Send service response
     * @param {Object} res - Express response object
     * @param {Object} serviceResult - Service result object
     */
    static serviceResponse(res, serviceResult) {
        if (serviceResult.success) {
            return this.sendSuccess(
                res,
                serviceResult.statusCode || this.StatusCode.OK,
                serviceResult.message,
                serviceResult.data
            );
        } else {
            return ErrorHandler.sendError(
                res,
                serviceResult.statusCode || this.StatusCode.INTERNAL_SERVER_ERROR,
                serviceResult.message,
                serviceResult.error
            );
        }
    }

    /**
     * Generic CRUD operations for any service
     */
    static list(res, data, pagination = null, resourceName = 'Resources') {
        const message = `${resourceName} retrieved successfully`;
        if (pagination) {
            return this.paginated(res, data, pagination, message);
        }
        return this.retrieved(res, message, data);
    }

    static get(res, data, resourceName = 'Resource') {
        return this.retrieved(res, `${resourceName} retrieved successfully`, data);
    }

    static create(res, data, resourceName = 'Resource') {
        return this.created(res, `${resourceName} created successfully`, data);
    }

    static update(res, data, resourceName = 'Resource') {
        return this.updated(res, `${resourceName} updated successfully`, data);
    }

    static remove(res, resourceName = 'Resource') {
        return this.deleted(res, `${resourceName} deleted successfully`);
    }

    static activate(res, data, resourceName = 'Resource') {
        return this.updated(res, `${resourceName} activated successfully`, data);
    }

    static deactivate(res, data, resourceName = 'Resource') {
        return this.updated(res, `${resourceName} deactivated successfully`, data);
    }

    static enable(res, data, resourceName = 'Resource') {
        return this.updated(res, `${resourceName} enabled successfully`, data);
    }

    static disable(res, data, resourceName = 'Resource') {
        return this.updated(res, `${resourceName} disabled successfully`, data);
    }

    static reset(res, data, resourceName = 'Resource') {
        return this.updated(res, `${resourceName} reset successfully`, data);
    }

    static check(res, data, resourceName = 'Resource') {
        return this.retrieved(res, `${resourceName} check completed`, data);
    }

    /**
     * Send access denied response
     * @param {Object} res - Express response object
     * @param {string} message - Error message
     */
    static accessDenied(res, message = ErrorHandler.getMessage('ACCESS_DENIED')) {
        return ErrorHandler.forbidden(res, message);
    }

    /**
     * Send validation error response
     * @param {Object} res - Express response object
     * @param {Array} errors - Validation errors
     */
    static validationError(res, errors) {
        return ErrorHandler.validationError(res, 'Validation failed', errors);
    }

    /**
     * Send service unavailable response
     * @param {Object} res - Express response object
     * @param {string} serviceName - Name of the service
     */
    static serviceUnavailable(res, serviceName) {
        return ErrorHandler.serviceUnavailable(res, serviceName);
    }

    /**
     * Send gateway error response
     * @param {Object} res - Express response object
     * @param {string} message - Error message
     * @param {*} error - Error details
     */
    static gatewayError(res, message, error) {
        return ErrorHandler.gatewayError(res, message, error);
    }
} 