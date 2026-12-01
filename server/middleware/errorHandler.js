const errorHandler = (err, req, res, next) => {
    let statusCode = err.statusCode || 500;
    let message = err.message;

    // Handle invalid JSON requests
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        statusCode = 400;
        message = "Invalid JSON format";
    }

    res.status(statusCode).json({
        status: statusCode >= 500 ? "error" : "fail",
        message: err.isOperational || statusCode === 400
            ? message
            : "Something went wrong!",
        ...(process.env.NODE_ENV === "development" && {
            stack: err.stack
        })
    });
};

module.exports = errorHandler;