import express from 'express'
import JwtController from '../controller/JwtController.js'
import JwtMiddleware from '../../middleware/JwtMiddleware.js'


export const router = express.Router()

router.post('/init', (req, res, next) => JwtController.init(req, res, next))
router.get('/listusers', (req, res, next) => JwtController.listAllUsers(req, res, next))
router.post('/register', (req, res, next) => JwtController.register(req,res, next))
router.post('/login', (req, res, next) => JwtController.login(req, res, next))
router.get('/verifytoken', (req, res, next) => JwtMiddleware.isJwtValid(req, res, next), (res, req, next) => JwtController.tokenVerified(res, req, next))

/*
http://localhost:3000/jwt/
*/