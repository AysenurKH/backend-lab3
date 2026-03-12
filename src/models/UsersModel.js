import DatabaseService from "../service/DatabaseService.js"
import bcrypt from 'bcrypt'
import JwtModel from '../models/JwtModel.js'

class UsersModel {

    #table = 'user_jwt'

    async getAllUsers() {
        const query = 'SELECT * FROM user'
        return await DatabaseService.query(query)
    }


    async getUserById(userId) {
        const query = 'SELECT * FROM user WHERE id = ?'
        const foundUserArray = await DatabaseService.query(query, [userId])
        return foundUserArray[0]
    }

    async createUser(user) {
        const { username, password, email } = user
        const query = 'INSERT INTO user (username, password, email) VALUES (?, ? , ?)'
        const result = await DatabaseService.query(query, [username, password, email])
        return result.insertId
    }

    async updateUser(userId, user) {
        const {username, password, email} = user
        const query = 'UPDATE user SET username = ?, password = ?, email = ? WHERE id = ?'
        const result = await DatabaseService.query(query, [username, password, email, userId])
        return result.affectedRows > 0
    }

    async deleteUser(userId) {
        const query = 'DELETE FROM user WHERE id = ?'
        const result = await DatabaseService.query(query, [userId])
        return result.affectedRows >0
    }

    async deleteAllUsers() {
        const query = 'DELETE FROM user'
        const result = await DatabaseService.query(query)
        console.log(result)
        const resultBoolean = result.affectedRows >0
        console.log(resultBoolean)
        return resultBoolean
    }

    // ------------ JWT -------------

    // I do the hashing of the passwords here instead of doing it in a separate prv method
    async initializeAndHashPasswords() {
        const queryGetAll = `SELECT * FROM ${this.#table}`
        const queryForSelectingPassword = `SELECT password FROM ${this.#table} WHERE username = ?`
        const queryForUpdatingPassword = `UPDATE ${this.#table} SET password = ? WHERE username = ?`
        const result = await DatabaseService.query(queryGetAll)

        // for...of... Works for iterable objects such as arrays, strings. Do it for every user in table
        for (const user of result) {
            const [{password}] = await DatabaseService.query(queryForSelectingPassword, [user.username])
            const hashedPassword = await bcrypt.hash(password, 10)
            await DatabaseService.query(queryForUpdatingPassword, [hashedPassword, user.username])
        }
    }

    async getUserByUsername(username) {
        const query = `SELECT * FROM ${this.#table} WHERE username = ?` 
        const user = await DatabaseService.query(query, [username])
        // condition ? true : false
        return user[0] === undefined ? false : user[0]
    }

    // frick it I'll add the hashing method

    async #hashingPassword(plainPassword) {
        const salting = 10
        return await bcrypt.hash(plainPassword, salting)
    }
    
    async createUserWithHashedPasswordUsingPlainPassword(username, password, email) {
        const query = `INSERT INTO ${this.#table} (username, password, email) VALUES (?, ? ,?)`
        const hashedPassword = await this.#hashingPassword(password)
        const resultFromDb = await DatabaseService.query(query, [username, hashedPassword, email])
        return resultFromDb.insertId
    }

    async login(username, password) {
        const user = await this.getUserByUsername(username)
        console.log("user", user)
        console.log("password from request", password)
        const selfHashedPassword = await bcrypt.hash(password, 10);
        console.log("Self hashed password", selfHashedPassword);
        if(!user) {
            throw new Error('user does not exist in DB')
        }

        const hashedPassword = user.password
        const resultOfPasswordCheck = await bcrypt.compare(password, hashedPassword)
        console.log("Bcrypt check result:", resultOfPasswordCheck);
        if (!resultOfPasswordCheck) {
            throw new Error('Password does not match')
        }

        const token = JwtModel.createJwtToken(user.username, user.role, user.email)
        return token
    }

    async getAllHashedPaswordUsers() {
        const query = `SELECT * FROM ${this.#table}`
        return await DatabaseService.query(query)
    }
}

export default new UsersModel()