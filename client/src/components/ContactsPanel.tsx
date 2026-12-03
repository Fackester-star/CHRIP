import { Search, UserPlus, MessageCircle } from 'lucide-react'
import { useState } from 'react'
import type { Contact } from '../data/mockData'

type ContactsPanelProps = {
  contacts: Contact[]
}

function ContactsPanel({ contacts }: ContactsPanelProps) {
  const [search, setSearch] = useState('')

  const filteredContacts = contacts.filter((contact) =>
    `${contact.name} ${contact.username}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  )

  return (
    <section className="contacts-page">
      <div className="page-heading">
        <div>
          <h2>Contacts</h2>
          <p>Your people, all in one place.</p>
        </div>

        <button className="primary-button">
          <UserPlus size={17} />
          Add contact
        </button>
      </div>

      <div className="search-box contacts-search">
        <Search size={17} />
        <input
          placeholder="Search people..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="contact-grid">
        {filteredContacts.map((contact) => (
          <article className="contact-card" key={contact.id}>
            <div className="contact-card-top">
              <div className="avatar-wrap">
                <div className="avatar contact-avatar">{contact.avatar}</div>
                {contact.online && <span className="online-indicator" />}
              </div>

              <span className={`status-pill ${contact.online ? 'online' : ''}`}>
                {contact.online ? 'Online' : 'Offline'}
              </span>
            </div>

            <h3>{contact.name}</h3>
            <span className="contact-username">{contact.username}</span>
            <p>{contact.status}</p>

            <button className="contact-message-button">
              <MessageCircle size={16} />
              Message
            </button>
          </article>
        ))}
      </div>

      {filteredContacts.length === 0 && (
        <p className="empty-search">No contacts found.</p>
      )}
    </section>
  )
}

export default ContactsPanel