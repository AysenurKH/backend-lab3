import { app } from './src/express.js'
import DatabaseService from './src/service/DatabaseService.js'

await DatabaseService.connect()
const port = process.env.PORT || 3000



// custom 404
app.use((req, res, next) => {
  res.status(404).send("Not founnd")
})

// custom error handler
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).send('Something is broke')
})

app.listen(port, () => {
    console.log(`Listening on port ${port}`)
})