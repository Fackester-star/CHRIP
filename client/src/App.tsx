import { useEffect, useState } from 'react'
import {
  Search,
  Sparkles,
  LogOut,
  Moon,
  Sun,
} from 'lucide-react'

import Sidebar from './components/Sidebar'
import type { View } from './components/Sidebar'

import ChatPanel from './components/ChatPanel'
import ContactsPanel from './components/ContactsPanel'
import SettingsPanel from './components/SettingsPanel'
import AuthPage from './pages/AuthPage'

import {
  initialConversations,
  initialContacts,
} from './data/mockData'

import type {
  Conversation,
  Message,
} from './data/mockData'

import type { AuthUser } from './services/auth'

import {
  getCurrentUser,
  logout,
} from './services/auth'

import './App.css'

function App() {
  const [user, setUser] = useState<AuthUser | null>(null)

  const [checkingSession, setCheckingSession] = useState(true)
  const [loggingOut, setLoggingOut] = useState(false)

  const [activeView, setActiveView] = useState<View>('Home')

  const [conversations, setConversations] =
    useState<Conversation[]>(initialConversations)

  const [selectedId, setSelectedId] = useState(1)

  const [theme, setTheme] = useState<'dark' | 'light'>('dark')

  const [logoutError, setLogoutError] = useState('')

  // Check existing login session
  useEffect(() => {
    async function checkSession() {
      try {
        const currentUser = await getCurrentUser()
        setUser(currentUser)
      } catch {
        setUser(null)
      } finally {
        setCheckingSession(false)
      }
    }

    checkSession()
  }, [])

  // Login success
  const handleLoginSuccess = (authenticatedUser: AuthUser) => {
    setUser(authenticatedUser)
    setActiveView('Home')
    setLogoutError('')
  }

  // Logout
  const handleLogout = async () => {
    if (loggingOut) return

    setLoggingOut(true)
    setLogoutError('')

    try {
      await logout()
    } catch (error) {
      console.error('Backend logout failed:', error)

      setLogoutError(
        'Could not confirm logout with the server. Please check your connection.'
      )
    } finally {
      // Always return to the login screen locally
      setUser(null)
      setActiveView('Home')
      setLoggingOut(false)
    }
  }

  // Send message
  const handleSendMessage = (message: Message) => {
    setConversations((current) =>
      current.map((conversation) =>
        conversation.id === selectedId
          ? {
              ...conversation,
              messages: [
                ...conversation.messages,
                message,
              ],
              lastMessage: message.text,
              time: message.time,
            }
          : conversation
      )
    )
  }

  // Dashboard content
  const renderContent = () => {
    switch (activeView) {
      case 'Home':
      case 'Chats':
        return (
          <ChatPanel
            conversations={conversations}
            selectedId={selectedId}
            onSelect={setSelectedId}
            onSend={handleSendMessage}
          />
        )

      case 'Contacts':
      case 'Discover':
        return (
          <ContactsPanel contacts={initialContacts} />
        )

      case 'Settings':
        return (
          <SettingsPanel
            theme={theme}
            onThemeChange={setTheme}
          />
        )

      case 'Notifications':
        return (
          <section className="simple-page">
            <h2>Notifications</h2>

            <p className="page-subtitle">
              Your latest updates.
            </p>

            <div className="notification-card">
              <span className="notification-emoji">💬</span>

              <div>
                <strong>
                  New message from Mika Tanaka
                </strong>

                <p>
                  That sounds like a great idea!
                </p>

                <small>Today · 10:42 AM</small>
              </div>
            </div>

            <div className="notification-card">
              <span className="notification-emoji">👋</span>

              <div>
                <strong>Kaito is online</strong>

                <p>
                  Your friend is available to chat.
                </p>

                <small>Today · 9:18 AM</small>
              </div>
            </div>
          </section>
        )

      case 'Profile':
        return (
          <section className="profile-page">
            <div className="profile-cover">
              <Sparkles size={24} />
            </div>

            <div className="profile-information">
              <div className="avatar profile-avatar">
                🌙
              </div>

              <h2>Your Profile</h2>

              <span>{user?.email}</span>

              <p>
                Your little corner of the CHRIP universe.
              </p>

              <button
                className="primary-button"
                onClick={() => setActiveView('Settings')}
              >
                Edit settings
              </button>
            </div>
          </section>
        )
    }
  }

  // Loading screen
  if (checkingSession) {
    return (
      <div className={`app-shell ${theme}`}>
        <div
          style={{
            minHeight: '100vh',
            display: 'grid',
            placeItems: 'center',
            fontSize: '18px',
          }}
        >
          Loading CHRIP...
        </div>
      </div>
    )
  }

  // Authentication screen
  if (!user) {
    return (
      <AuthPage onSuccess={handleLoginSuccess} />
    )
  }

  // Main dashboard
  return (
    <div className={`app-shell ${theme}`}>

      <Sidebar
        activeView={activeView}
        onNavigate={setActiveView}
      />

      <main className="main-content">

        {/* Top navigation */}
        <header className="topbar">

          <div className="breadcrumb">
            <span>Workspace</span>

            <span className="breadcrumb-divider">
              /
            </span>

            <strong>{activeView}</strong>
          </div>

          <div className="topbar-right">

            <div className="topbar-search">
              <Search size={16} />

              <input
                placeholder="Search CHRIP..."
              />

              <kbd>⌘ K</kbd>
            </div>

            {/* Theme toggle */}
            <button
              type="button"
              className="topbar-avatar"
              onClick={() => {
                setTheme((current) =>
                  current === 'dark' ? 'light' : 'dark'
                )
              }}
              title={
                theme === 'dark'
                  ? 'Switch to light mode'
                  : 'Switch to dark mode'
              }
              aria-label="Toggle theme"
              style={{
                cursor: 'pointer',
                border: 'none',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              {theme === 'dark' ? (
                <Moon size={20} />
              ) : (
                <Sun size={20} />
              )}
            </button>

            {/* Logout */}
            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              aria-label="Logout"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 14px',
                borderRadius: '10px',
                border: '1px solid var(--border-color)',
                background: 'transparent',
                color: 'inherit',
                cursor: loggingOut ? 'wait' : 'pointer',
                opacity: loggingOut ? 0.6 : 1,
              }}
            >
              <LogOut size={16} />

              {loggingOut ? 'Logging out...' : 'Logout'}
            </button>

          </div>
        </header>

        {/* Logout error */}
        {logoutError && (
          <div
            role="alert"
            style={{
              padding: '12px 24px',
              color: '#e05260',
            }}
          >
            {logoutError}
          </div>
        )}

        {/* Dashboard content */}
        <div className="content-area">

          <div className="welcome-heading">
            <div>

              <span className="eyebrow">
                YOUR PERSONAL SPACE
              </span>

              <h1>
                {activeView === 'Home'
                  ? 'Welcome to CHRIP'
                  : activeView}

                <span className="heading-sparkle">
                  {' '}✦
                </span>
              </h1>

              <p>
                {activeView === 'Home'
                  ? 'A little space for the conversations that matter.'
                  : `Explore your ${activeView.toLowerCase()} space.`}
              </p>

            </div>
          </div>

          {renderContent()}

          <footer className="app-footer">
            <span>CHRIP © 2026</span>

            <span>
              Made for meaningful connections ✦
            </span>
          </footer>

        </div>
      </main>
    </div>
  )
}

export default App