export type Message = {
  id: number
  text: string
  time: string
  sent: boolean
}

export type Conversation = {
  id: number
  name: string
  username: string
  avatar: string
  online: boolean
  lastMessage: string
  time: string
  unread: number
  messages: Message[]
}

export type Contact = {
  id: number
  name: string
  username: string
  avatar: string
  online: boolean
  status: string
}

export const initialConversations: Conversation[] = [
  {
    id: 1,
    name: 'Mika Tanaka',
    username: '@mika',
    avatar: '🌸',
    online: true,
    lastMessage: 'That sounds like a great idea!',
    time: '10:42 AM',
    unread: 2,
    messages: [
      { id: 1, text: 'Hey! How are you doing?', time: '10:30 AM', sent: false },
      { id: 2, text: 'Doing great! How about you?', time: '10:32 AM', sent: true },
      { id: 3, text: 'I was thinking about our project.', time: '10:35 AM', sent: false },
      { id: 4, text: 'That sounds like a great idea!', time: '10:42 AM', sent: false },
    ],
  },
  {
    id: 2,
    name: 'Kaito Nakamura',
    username: '@kaito',
    avatar: '🦊',
    online: true,
    lastMessage: 'See you tomorrow!',
    time: '9:18 AM',
    unread: 0,
    messages: [
      { id: 1, text: 'Did you finish the assignment?', time: '9:10 AM', sent: false },
      { id: 2, text: 'Almost done with it.', time: '9:14 AM', sent: true },
      { id: 3, text: 'See you tomorrow!', time: '9:18 AM', sent: false },
    ],
  },
  {
    id: 3,
    name: 'Yuna Sato',
    username: '@yuna',
    avatar: '🐰',
    online: false,
    lastMessage: 'Thank you so much 💜',
    time: 'Yesterday',
    unread: 0,
    messages: [
      { id: 1, text: 'I sent you the notes.', time: 'Yesterday', sent: true },
      { id: 2, text: 'Thank you so much 💜', time: 'Yesterday', sent: false },
    ],
  },
  {
    id: 4,
    name: 'Ren Watanabe',
    username: '@ren',
    avatar: '🐻',
    online: false,
    lastMessage: 'Let’s catch up soon.',
    time: 'Monday',
    unread: 0,
    messages: [
      { id: 1, text: 'It was nice talking to you!', time: 'Monday', sent: false },
      { id: 2, text: 'Let’s catch up soon.', time: 'Monday', sent: false },
    ],
  },
]

export const initialContacts: Contact[] = [
  { id: 1, name: 'Mika Tanaka', username: '@mika', avatar: '🌸', online: true, status: 'Available for a chat' },
  { id: 2, name: 'Kaito Nakamura', username: '@kaito', avatar: '🦊', online: true, status: 'Working on something' },
  { id: 3, name: 'Yuna Sato', username: '@yuna', avatar: '🐰', online: false, status: 'Having a quiet day' },
  { id: 4, name: 'Ren Watanabe', username: '@ren', avatar: '🐻', online: false, status: 'Exploring the world' },
  { id: 5, name: 'Aki Mori', username: '@aki', avatar: '🐱', online: true, status: 'Listening to music' },
  { id: 6, name: 'Hana Ito', username: '@hana', avatar: '🦋', online: false, status: 'Enjoying the day' },
]