import mysql from 'mysql2/promise'
import { config  } from '../config/database.js'

class DatabaseService {

    #connection = null

    async connect() {
        try {
            this.#connection = await mysql.createConnection(config)
        } catch (error) {
            console.error(error)
        }
        process.on('SIGINT', () => this.closeConnection())
        process.on('SIGTERM', () => this.closeConnection())
    }

    async query(queryString, params = []) {
        try {
            const [rows] = await this.#connection.execute(queryString, params)
            return rows
        } catch (error) {
            throw new Error(`Database error: ${error.message}`)
        }
    }

    async closeConnection() {
        try {
            await this.#connection.end()
            console.log('DB connection closed.')
        } catch (error) {
            console.error(`Error closing the database connection:`, error.message)
            throw error
        }
    }
}

export default new DatabaseService()