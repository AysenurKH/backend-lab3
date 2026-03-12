import express from 'express'
import ApiKeyMiddleware from '../../middleware/ApiKeyMiddleware.js'
import ApiKeyController from '../controller/ApiKeyController.js'

export const router = express.Router()

router.get('/apikeytest', (req, res, next) => ApiKeyMiddleware.verifyApiKey(req,  res, next), (req, res, next) => ApiKeyController.magicAnswer(req, res, next))
router.post('/apikeytest', (req, res, next) => ApiKeyMiddleware.verifyApiKey(req,  res, next), (req, res, next) => ApiKeyController.magicAnswer(req, res, next))

/*
to send as a body in postman:

{ 
    "authorization": "8040462fc9c65d3ad045eec6bf994e8d"
}

to send as a header in postman:
    - go to headers tab and copy paste 

to send as a query string:

http://localhost:3000/apikey/apikeyTest?API_KEY=8040462fc9c65d3ad045eec6bf994e8d    

*/

