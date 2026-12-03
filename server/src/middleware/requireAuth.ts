import { Request, Response, NextFunction } from 'express'
import { createHash } from 'node:crypto'
import prisma from '../config/prisma'

const requireAuth = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
  console.log('Received cookie names:', Object.keys(req.cookies || {}))

  const sessionToken = req.cookies?.chrip_session
    if (!sessionToken) {
      return res.status(401).json({
        message: 'Authentication required'
      })
    }

    const tokenHash = createHash('sha256')
      .update(sessionToken)
      .digest('hex')

    const session = await prisma.session.findFirst({
      where: {
        tokenHash,
        revokedAt: null,
        expiresAt: {
          gt: new Date()
        }
      },
      include: {
        user: true
      }
    })

    if (!session) {
      return res.status(401).json({
        message: 'Invalid or expired session'
      })
    }

    res.locals.user = session.user

    next()
  } catch (error) {
    console.error('Authentication error:', error)

    return res.status(500).json({
      message: 'Authentication failed'
    })
  }
}

export default requireAuth