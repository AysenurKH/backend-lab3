import jwt from 'jsonwebtoken'

class JwtModel {

    createJwtToken(username, role, email) {
        const payload = {
            iss: 'issuer id',
            sub: username, username, email, role,
            permissions: ['read', 'write'],
            iat: Date.now()
        }

        const options = {
            expiresIn: '1h'
        }

        const token = jwt.sign(payload, process.env.JWT_SECRET, options)
        return token
    }

    // extract payload
    decode(token) {
        console.log('Token value passed into decode(): ' + token)
        return jwt.decode(token)
    }

    verify(token) {
        console.log('Token value passed into verify(): ' + token)
        console.log('String token value passed into verify(): ' + token)

        return jwt.verify(token, process.env.JWT_SECRET)
    }

}

export default new JwtModel()