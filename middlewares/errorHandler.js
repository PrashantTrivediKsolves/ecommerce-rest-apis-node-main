import { DEBUG_MODE } from '../config/index.js';
import { ValidationError } from 'joi';
import CustomErrorHandler from '../services/CustomErrorHandler.js';

const errorHandler = (err, req, res, next) => {
    let statusCode = 500;
    let data = {
        message: 'Internal Server Error',
    };

    // Handle Joi validation error
    if (err instanceof ValidationError) {
        statusCode = 422;
        data.message = err.message;
    }

    // Handle custom errors
    else if (err instanceof CustomErrorHandler) {
        statusCode = err.status;
        data.message = err.message;
    }

    // If debug mode is on, add original error message
    if (DEBUG_MODE?.toLowerCase() === 'true' && err.message) {
        data.originalError = err.message;
    }

    return res.status(statusCode).json(data);
};

export default errorHandler;
