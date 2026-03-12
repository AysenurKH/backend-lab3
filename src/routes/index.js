import express from 'express'
import { router as usersRouter } from './userRoute.js'
import { router as apiKeyRouter } from './apiKeyRoute.js'
import { router as jwtRouter } from './jwtRoute.js'


export const router = express.Router()

router.use('/v3', usersRouter)
router.use('/apikey', apiKeyRouter)
router.use('/jwt', jwtRouter)