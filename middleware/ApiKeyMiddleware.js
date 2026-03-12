import ApiKeyModel from '../src/models/ApiKeyModel.js'
class ApiKeyMiddleware {

    verifyApiKey(req, res, next) {

        const apiKey = req.query.API_KEY ||
                        req.header('Authorization') ||
                        req.body.authorization || 
                        null

        const validKeys = ApiKeyModel.getAllKeys()
        const validKey = validKeys.find(k => k.key === apiKey)

        if(!validKey) {
            return res.status(403).json({message: 'API key is invalid, not in valid list'})
        }
        next()
    }

}

export default new ApiKeyMiddleware()