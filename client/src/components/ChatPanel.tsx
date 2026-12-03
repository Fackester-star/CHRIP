import { useState } from 'react'
import {
  Search,
  Plus,
  MoreHorizontal,
  Phone,
  Video,
  Smile,
  Paperclip,
  Send,
  CheckCheck,
} from 'lucide-react'

import type { Conversation, Message } from '../data/mockData'

type ChatPanelProps = {
  conversations: Conversation[]
  selectedId: number
  onSelect: (id: number) => void
  onSend: (message: Message) => void
}

function ChatPanel({
  conversations,
  selectedId,
  onSelect,
  onSend,
}: ChatPanelProps) {
  const [search, setSearch] = useState('')
  const [message, setMessage] = useState('')

  const selected = conversations.find((chat) => chat.id === selectedId)

  const filteredConversations = conversations.filter((chat) =>
    chat.name.toLowerCase().includes(search.toLowerCase()),
  )

  const handleSend = () => {
    const text = message.trim()

    if (!text) return

    onSend({
      id: Date.now(),
      text,
      time: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
      sent: true,
    })

    setMessage('')
  }

  return (
    <section className="chat-layout">
      <div className="conversation-list">
        <div className="panel-heading">
          <div>
            <h2>Messages</h2>
            <p>Your conversations</p>
          </div>

          <button className="icon-button" aria-label="New conversation">
            <Plus size={20} />
          </button>
        </div>

        <div className="search-box">
          <Search size={17} />
          <input
            type="text"
            placeholder="Search conversations..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="conversation-items">
          {filteredConversations.map((chat) => (
            <button
              key={chat.id}
              className={`conversation-item ${
                selectedId === chat.id ? 'selected' : ''
              }`}
              onClick={() => onSelect(chat.id)}
            >
              <div className="avatar-wrap">
                <div className="avatar">{chat.avatar}</div>
                {chat.online && <span className="online-indicator" />}
              </div>

              <div className="conversation-details">
                <div className="conversation-top">
                  <strong>{chat.name}</strong>
                  <span>{chat.time}</span>
                </div>

                <div className="conversation-bottom">
                  <p>{chat.lastMessage}</p>
                  {chat.unread > 0 && (
                    <span className="unread-count">{chat.unread}</span>
                  )}
                </div>
              </div>
            </button>
          ))}

          {filteredConversations.length === 0 && (
            <p className="empty-search">No conversations found.</p>
          )}
        </div>
      </div>

      {selected ? (
        <div className="chat-window">
          <header className="chat-header">
            <div className="chat-person">
              <div className="avatar-wrap">
                <div className="avatar">{selected.avatar}</div>
                {selected.online && <span className="online-indicator" />}
              </div>

              <div>
                <strong>{selected.name}</strong>
                <span className="person-status">
                  {selected.online ? 'Online' : 'Offline'}
                </span>
              </div>
            </div>

            <div className="chat-actions">
              <button className="icon-button" aria-label="Voice call">
                <Phone size={19} />
              </button>
              <button className="icon-button" aria-label="Video call">
                <Video size={20} />
              </button>
              <button className="icon-button" aria-label="More options">
                <MoreHorizontal size={21} />
              </button>
            </div>
          </header>

          <div className="chat-date">
            <span>Today</span>
          </div>

          <div className="message-area">
            {selected.messages.map((msg) => (
              <div
                key={msg.id}
                className={`message-row ${msg.sent ? 'sent' : 'received'}`}
              >
                {!msg.sent && (
                  <div className="avatar message-avatar">
                    {selected.avatar}
                  </div>
                )}

                <div className="message-content">
                  <div className="message-bubble">{msg.text}</div>
                  <div className="message-meta">
                    <span>{msg.time}</span>
                    {msg.sent && <CheckCheck size={14} />}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="message-composer">
            <button className="icon-button" aria-label="Attach file">
              <Paperclip size={19} />
            </button>

            <input
              type="text"
              placeholder="Write a message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSend()
              }}
            />

            <button className="icon-button" aria-label="Add emoji">
              <Smile size={20} />
            </button>

            <button
              className="send-button"
              onClick={handleSend}
              aria-label="Send message"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      ) : (
        <div className="empty-chat">
          <span>💬</span>
          <h3>Select a conversation</h3>
          <p>Choose a chat to start talking.</p>
        </div>
      )}
    </section>
  )
}

export default ChatPanel