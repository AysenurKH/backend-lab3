import express from 'express'
import UsersController from '../controller/UsersController.js'

export const router = express.Router()

router.get('/users', (req, res, next) => UsersController.getAllUsers(req, res, next))
router.get('/users/:id', (req, res, next) => UsersController.getUserById(req, res, next))
router.post('/users', (req, res, next) => UsersController.createUser(req, res, next))
router.patch('/users/:id', (req, res, next) => UsersController.updateUser(req, res, next))
router.put('/users/:id', (req, res, next) => UsersController.replaceUser(req, res, next))
router.delete('/users/:id', (req, res, next) => UsersController.deleteUser(req, res, next))
router.delete('/users', (req, res, next) => UsersController.deleteAllUsers(req, res, next))

