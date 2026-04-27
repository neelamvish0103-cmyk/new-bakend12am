import nodemon from "nodemon";

// Success Response
export const sendResponse = (
    res,
    message = "Success",
    data = null,
    statusCode = 200,
    meta = null
) => {
    return res.status(statusCode).json({
        success: true,
        message,
        data,
        meta,
        error: null
    });
};

// Error Response
export const sendError = (
    res,
    message = "Something went wrong",
    statusCode = 500,
    error = null
) => {
    return res.status(statusCode).json({
        success: false,
        message,
        data: null,
        error,
        meta: null
    });
};

// Universal Response (Advanced - optional)
export const apiResponse = (
    res,
    {
        success = true,
        statusCode = 200,
        message = "",
        data = null,
        error = null,
        meta = null
    }
) => {
    return res.status(statusCode).json({
        success,
        message,
        data,
        error,
        meta
    });
};nodemon