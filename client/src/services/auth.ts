const API_URL = 'http://localhost:5000/api/auth'

export interface AuthUser {
  id: string
  email: string
  role: string
}

export interface AuthResponse {
  message: string
  user?: AuthUser
}

export async function register(
  email: string,
  password: string
): Promise<AuthResponse> {
  const response = await fetch(`${API_URL}/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ email, password }),
    credentials: 'include'
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Registration failed')
  }

  return data
}

export async function login(
  email: string,
  password: string
): Promise<AuthResponse> {
  const response = await fetch(`${API_URL}/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ email, password }),
    credentials: 'include'
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Login failed')
  }

  return data
}

export async function getCurrentUser(): Promise<AuthUser> {
  const response = await fetch(`${API_URL}/me`, {
    credentials: 'include'
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Authentication required')
  }

  return data.user
}

export async function logout(): Promise<void> {
  const response = await fetch(`${API_URL}/logout`, {
    method: 'POST',
    credentials: 'include'
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Logout failed')
  }
}