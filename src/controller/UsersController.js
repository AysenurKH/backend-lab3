import UsersModel from '../models/UsersModel.js'
import DatabaseService from '../service/DatabaseService.js'

class UsersController {

    async getAllUsers(req, res, next) {
        const users = await UsersModel.getAllUsers()
        res.json(users)
    }

    async getUserById(req, res, next) {
        const userId = parseInt(req.params.id)
        const user = await UsersModel.getUserById(userId)
        if (!user) {
            res.status(404).json({ error: 'User not found' })
            res.json(user)
        } else {
            res.json(user)
        }
    }

    async createUser(req, res, next) {
        const user = req.body
        const userId = await UsersModel.createUser(user)
        res.status(201).json(userId)
    }

    async updateUser(req, res, next) {
        const userId = parseInt(req.params.id)
        const updatedData = req.body
        const user = await UsersModel.getUserById(userId)
        if (!user) {
            res.status(404).json({ error: 'User nt found' })
        } else {
            Object.assign(user, updatedData) // after this line user is the new updated version
            UsersModel.updateUser(userId, user)
            res.json(user)
        }
    }

    async replaceUser(req, res, next) {
        const userId = parseInt(req.params.id)
        const newUserData = req.body
        if (!newUserData.username || !newUserData.password || !newUserData.email) {
            return res.status(400).json({ error: 'Fields cannot be null' })
        }
        const user = await UsersModel.getUserById(userId)
        if (!user) {
            return res.status(404).json({ error: 'User not found' })
        }
        UsersModel.updateUser(userId, newUserData)
        res.json(newUserData)
    }

    async deleteUser(req, res, next) {
        const userId = parseInt(req.params.id)
        const user = await UsersModel.getUserById(userId)
        if (!user) {
            return res.status(404).json({ error: 'User not found' })
        }
        UsersModel.deleteUser(userId)
        res.status(204).json()
    }

    async deleteAllUsers(req, res, next) {
        const result = await UsersModel.deleteAllUsers()
        if (!result) {
            return res.status(404).json({ error: 'nothing to delete in db' })
        } else {
            res.status(204).json()
        }
    }

}

export default new UsersController()