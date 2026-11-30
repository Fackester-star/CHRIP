import { Router } from 'express'
import prisma from '../config/prisma'
const router = Router()

router.get('/', async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`

    res.json({
      status: 'success',
      message: 'CHRIP server and database are connected!'
    })
  } catch (error) {
    console.error('Database connection failed:', error)

    res.status(500).json({
      status: 'error',
      message: 'Database connection failed'
    })
  }
})

export default router