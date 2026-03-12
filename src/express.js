import express from 'express'
import { router } from './routes/index.js'
import ErrorHandler from '../middleware/ErrorHandler.js'
import helmet from 'helmet'

export const app = express()
app.disable('x-powered-by')

app.use(express.json())
app.use(helmet())



app.use('/', router)


//404 handler
app.use(ErrorHandler.notFoundDefault)

//Global handler
app.use(ErrorHandler.errorDefault)