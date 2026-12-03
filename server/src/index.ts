import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'

import healthRouter from './routes/health'
import authRouter from './routes/auth'

const app = express()
const PORT = 5000

// Middleware
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}))

app.use(express.json())
app.use(cookieParser())

// Routes
app.use('/api/health', healthRouter)
app.use('/api/auth', authRouter)

// Start server
app.listen(PORT, () => {
  console.log(`CHRIP server running at http://localhost:${PORT}`)
})