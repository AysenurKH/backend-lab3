import http from 'http'

class ErrorHandler {

    // default error handler for 404 routes
    notFoundDefault(req, res, next) {
        const error = new Error(http.STATUS_CODES[404] ||'Not Found')
        error.status = 404
        next(error)
    }

    //global error handler
    errorDefault(error, req, res, next) {
        if (process.env.NODE_ENV !== 'test'){
            console.log(error.stack)
        }

        const statusCode = error.status || 500
        // condition ? True : False
        const message = process.env.NODE_ENV === 'production' ? 'Something went wrong' : error.message

        res.status(statusCode).json({status : statusCode, message})
    }
}

export default new ErrorHandler()