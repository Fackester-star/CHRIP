import {
  House,
  MessageCircle,
  Users,
  Compass,
  Bell,
  UserRound,
  Settings,
} from 'lucide-react'

export type View =
  | 'Home'
  | 'Chats'
  | 'Contacts'
  | 'Discover'
  | 'Notifications'
  | 'Profile'
  | 'Settings'

type SidebarProps = {
  activeView: View
  onNavigate: (view: View) => void
}

const navigation: { label: View; icon: typeof House }[] = [
  { label: 'Home', icon: House },
  { label: 'Chats', icon: MessageCircle },
  { label: 'Contacts', icon: Users },
  { label: 'Discover', icon: Compass },
  { label: 'Notifications', icon: Bell },
  { label: 'Profile', icon: UserRound },
  { label: 'Settings', icon: Settings },
]

function Sidebar({ activeView, onNavigate }: SidebarProps) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">C</div>
        <span>chrip<span className="brand-dot">.</span></span>
      </div>

      <div className="sidebar-section-label">MENU</div>

      <nav className="sidebar-nav">
        {navigation.map(({ label, icon: Icon }) => (
          <button
            key={label}
            className={`nav-item ${activeView === label ? 'active' : ''}`}
            onClick={() => onNavigate(label)}
          >
            <Icon size={19} strokeWidth={1.8} />
            <span>{label}</span>
            {label === 'Notifications' && (
              <span className="notification-dot" />
            )}
          </button>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-promo">
          <div className="promo-icon">✦</div>
          <strong>Your space, your style.</strong>
          <p>Make CHRIP feel like yours.</p>
          <button onClick={() => onNavigate('Settings')}>
            Customize
          </button>
        </div>

        <div className="sidebar-user">
          <div className="avatar user-avatar">🌙</div>
          <div className="user-info">
            <strong>Your Profile</strong>
            <span>@yourusername</span>
          </div>
          <button
            className="user-settings"
            aria-label="Open settings"
            onClick={() => onNavigate('Settings')}
          >
            <Settings size={18} />
          </button>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar