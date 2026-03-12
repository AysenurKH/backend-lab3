
class ApiKeyController {
    magicAnswer(req, res, next) {
        res.json({message: 'Yes, the answer is 42 i guess'})
    }
}

export default new ApiKeyController()