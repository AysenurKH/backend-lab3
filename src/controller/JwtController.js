//import JwtModel from '../models/JwtModel.js'
import UsersModel from '../models/UsersModel.js'
import JwtModel from '../models/JwtModel.js'
import DatabaseService from '../service/DatabaseService.js'

class JwtController{

    async init(req, res, next){
        await UsersModel.initializeAndHashPasswords()
        res.json({message: 'The DB was initiated and passwords were set'})
    }

    async listAllUsers(req, res, next) {
        const result = await UsersModel.getAllHashedPaswordUsers()
        return res.json(result)
    }

    async register(req, res, next) {
        const username = req.body.username
        const password = req.body.password
        const email = req.body.email
        const user = await UsersModel.getUserByUsername(username)

        if(user){
            return res.status(409).json( { type: 'failed',
                message: 'user already exists, cannot be registered'
            } )
        }

        await UsersModel.createUserWithHashedPasswordUsingPlainPassword(username, password, email)
        res.json({type: 'success', message: 'the user was registered', user:{username}})
    }

    async login(req, res, next) {
        const username = req.body.username
        const password = req.body.password

        let jwtToken

        try {
            jwtToken = await UsersModel.login(username, password)
        } catch (error) {
            return res.status(401).json({
                type: 'failed',
                message: 'wrong user or password'
            })
        }

        res.json({
            type: 'success',
            message: 'the user was authenticated',
            payload: JwtModel.decode(jwtToken),
            token : jwtToken
        })
    }

    async tokenVerified(req, res, next) {
        res.json ( {
            type: 'success',
            message: 'JWT is validated',
            payload: res.locals.jwt
        })
    }

}
export default new JwtController()