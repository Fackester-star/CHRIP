import { useState } from 'react'
import {
  UserRound,
  ShieldCheck,
  Bell,
  Palette,
  Lock,
  Eye,
} from 'lucide-react'

type SettingsPanelProps = {
  theme: 'dark' | 'light'
  onThemeChange: (theme: 'dark' | 'light') => void
}

function SettingsPanel({ theme, onThemeChange }: SettingsPanelProps) {
  const [activeSection, setActiveSection] = useState('Appearance')
  const [privateProfile, setPrivateProfile] = useState(false)
  const [readReceipts, setReadReceipts] = useState(true)
  const [notifications, setNotifications] = useState(true)

  const sections = [
    { label: 'Account', icon: UserRound },
    { label: 'Privacy', icon: ShieldCheck },
    { label: 'Notifications', icon: Bell },
    { label: 'Appearance', icon: Palette },
  ]

  return (
    <section className="settings-page">
      <div className="page-heading">
        <div>
          <h2>Settings</h2>
          <p>Manage your CHRIP experience.</p>
        </div>
      </div>

      <div className="settings-layout">
        <div className="settings-menu">
          {sections.map(({ label, icon: Icon }) => (
            <button
              key={label}
              className={`settings-menu-item ${
                activeSection === label ? 'active' : ''
              }`}
              onClick={() => setActiveSection(label)}
            >
              <Icon size={18} />
              {label}
            </button>
          ))}
        </div>

        <div className="settings-content">
          {activeSection === 'Appearance' && (
            <>
              <h3>Appearance</h3>
              <p className="settings-description">
                Make CHRIP comfortable for your eyes.
              </p>

              <div className="setting-block">
                <div>
                  <strong>Theme</strong>
                  <p>Choose your preferred appearance.</p>
                </div>

                <div className="theme-options">
                  <button
                    className={`theme-option dark-option ${
                      theme === 'dark' ? 'chosen' : ''
                    }`}
                    onClick={() => onThemeChange('dark')}
                  >
                    <span className="theme-preview dark-preview">☾</span>
                    <strong>Dark</strong>
                  </button>

                  <button
                    className={`theme-option light-option ${
                      theme === 'light' ? 'chosen' : ''
                    }`}
                    onClick={() => onThemeChange('light')}
                  >
                    <span className="theme-preview light-preview">☀</span>
                    <strong>Light</strong>
                  </button>
                </div>
              </div>

              <div className="setting-block">
                <div>
                  <strong>Accent color</strong>
                  <p>Lavender is the default CHRIP accent.</p>
                </div>
                <div className="accent-preview">
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </>
          )}

          {activeSection === 'Privacy' && (
            <>
              <h3>Privacy</h3>
              <p className="settings-description">
                Control what other people can see.
              </p>

              <SettingToggle
                icon={<Lock size={19} />}
                title="Private profile"
                description="Limit who can view your profile."
                checked={privateProfile}
                onChange={setPrivateProfile}
              />

              <SettingToggle
                icon={<Eye size={19} />}
                title="Read receipts"
                description="Let people know when you've read messages."
                checked={readReceipts}
                onChange={setReadReceipts}
              />
            </>
          )}

          {activeSection === 'Notifications' && (
            <>
              <h3>Notifications</h3>
              <p className="settings-description">
                Choose how CHRIP keeps you updated.
              </p>

              <SettingToggle
                icon={<Bell size={19} />}
                title="Message notifications"
                description="Receive notifications for new messages."
                checked={notifications}
                onChange={setNotifications}
              />
            </>
          )}

          {activeSection === 'Account' && (
            <>
              <h3>Account</h3>
              <p className="settings-description">
                Your account information.
              </p>

              <div className="account-card">
                <div className="avatar account-avatar">🌙</div>
                <div>
                  <strong>Your Profile</strong>
                  <p>@yourusername</p>
                </div>
              </div>

              <div className="account-detail">
                <span>Email address</span>
                <strong>Not connected yet</strong>
              </div>

              <div className="account-detail">
                <span>Account status</span>
                <strong>Demo account</strong>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  )
}

type SettingToggleProps = {
  icon: React.ReactNode
  title: string
  description: string
  checked: boolean
  onChange: (value: boolean) => void
}

function SettingToggle({
  icon,
  title,
  description,
  checked,
  onChange,
}: SettingToggleProps) {
  return (
    <div className="setting-toggle-row">
      <div className="setting-toggle-icon">{icon}</div>

      <div className="setting-toggle-text">
        <strong>{title}</strong>
        <p>{description}</p>
      </div>

      <button
        className={`toggle ${checked ? 'enabled' : ''}`}
        onClick={() => onChange(!checked)}
        aria-label={`Toggle ${title}`}
        aria-pressed={checked}
      >
        <span />
      </button>
    </div>
  )
}

export default SettingsPanel