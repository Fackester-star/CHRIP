import requireAuth from '../middleware/requireAuth'
import { Router } from 'express'
import { createHash, randomBytes } from 'node:crypto'
import bcrypt from 'bcryptjs'
import prisma from '../config/prisma'

const router = Router()

// User Registration
router.post('/register', async (req, res) => {
  try {
    const { email, password } = req.body

    // Validate input
    if (!email || !password) {
      return res.status(400).json({
        message: 'Email and password are required'
      })
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailRegex.test(email)) {
      return res.status(400).json({
        message: 'Please enter a valid email address'
      })
    }

    // Validate password length
    if (password.length < 8) {
      return res.status(400).json({
        message: 'Password must contain at least 8 characters'
      })
    }

    // Check whether user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email: email.toLowerCase().trim() }
    })

    if (existingUser) {
      return res.status(409).json({
        message: 'An account with this email already exists'
      })
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 12)

    // Create user
    const user = await prisma.user.create({
      data: {
        email: email.toLowerCase().trim(),
        passwordHash
      },
      select: {
        id: true,
        email: true,
        createdAt: true
      }
    })

    return res.status(201).json({
      message: 'CHRIP account created successfully!',
      user
    })

  } catch (error) {
    console.error('Registration error:', error)

    return res.status(500).json({
      message: 'Something went wrong during registration'
    })
  }
})

// User Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({
        message: 'Email and password are required'
      })
    }

    // Find user
    const user = await prisma.user.findUnique({
      where: {
        email: email.toLowerCase().trim()
      }
    })

    if (!user) {
      return res.status(401).json({
        message: 'Invalid email or password'
      })
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(
      password,
      user.passwordHash
    )

    if (!isPasswordValid) {
      return res.status(401).json({
        message: 'Invalid email or password'
      })
    }

    // Generate a secure session token
    const sessionToken = randomBytes(32).toString('hex')

    // Hash the token before storing it
    const tokenHash = createHash('sha256')
      .update(sessionToken)
      .digest('hex')

    // Session expires after 7 days
    const expiresAt = new Date(
      Date.now() + 7 * 24 * 60 * 60 * 1000
    )

    // Save session in PostgreSQL
    await prisma.session.create({
      data: {
        userId: user.id,
        tokenHash,
        expiresAt
      }
    })

    // Send session token using an HTTP-only cookie
    res.cookie('chrip_session', sessionToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
      path: '/'
    })

    return res.status(200).json({
      message: 'Login successful!',
      user: {
        id: user.id,
        email: user.email,
        role: user.role
      }
    })

  } catch (error) {
    console.error('Login error:', error)

    return res.status(500).json({
      message: 'Something went wrong during login'
    })
  }
})

// Get Current Logged-in User
router.get('/me', requireAuth, (req, res) => {
  const user = res.locals.user

  return res.status(200).json({
    message: 'Authenticated successfully',
    user: {
      id: user.id,
      email: user.email,
      role: user.role
    }
  })
})

export default router
