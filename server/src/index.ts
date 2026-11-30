import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import healthRouter from './routes/health'

const app = express()
const PORT = 5000

// Middleware
app.use(cors())
app.use(express.json())

// Routes
app.use('/api/health', healthRouter)

// Start server
app.listen(PORT, () => {
  console.log(`CHRIP server running at http://localhost:${PORT}`)
})
