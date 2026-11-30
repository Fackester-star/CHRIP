import { useEffect, useState } from 'react'

const messages = [
  'Hey! 👋',
  'How are you? ✨',
  "It's been a while! 💜",
  'Let’s chat! 💬',
]

function ConversationScene() {
  const [activeMessage, setActiveMessage] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveMessage((current) => (current + 1) % messages.length)
    }, 4200)

    return () => window.clearInterval(timer)
  }, [])

  return (
    <div className="conversation-scene realistic-scene">
      {messages.map((message, index) => (
        <div
          key={message}
          className={`chrip-bubble bubble-position-${index} ${
            activeMessage === index ? 'is-visible' : ''
          }`}
          aria-live="polite"
        >
          {message}
        </div>
      ))}
    </div>
  )
}

export default ConversationScene