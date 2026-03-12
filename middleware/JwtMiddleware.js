import JwtModel from "../src/models/JwtModel.js"
class JwtMiddleware {

    isJwtValid(req, res, next) {

        console.log("HEADERS:", req.headers)
        console.log("BODY:", req.body)
        
        const token = req.header('Authorization') || null
        

        console.log("Auth header online debugging way: " + req.headers.authorization)
        console.log("Auth header teacher debugging way: " + req.header('Authorization'))

        

        try {
            //res. locals is for local variables related to the response to the current request
            res.locals.jwt = JwtModel.verify(token)
            console.log('Return value from jwts verify method: ' + res.locals.jwt)
        } catch (error) {
            console.log(error)
            error.status = 403
            if (error.name === 'TokenExpiredError') {
                error.status = 401
            }
            throw error
        }

        next()
    }

}

export default new JwtMiddleware()