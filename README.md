# CHRIP

**An anime-inspired real-time messaging application.**

CHRIP is a full-stack social messaging application designed to provide users with a personalized messaging experience through customizable themes, avatars, private conversations, and group chats.

## Planned Technologies

- **Frontend:** React, TypeScript
- **Styling:** Tailwind CSS
- **Backend:** Node.js, Express.js, TypeScript
- **Database:** MongoDB
- **Real-time Communication:** Socket.IO
- **Authentication:** JWT
- **Media Storage:** Cloudinary
- **Version Control:** Git and GitHub

## Planned Features

- User registration and authentication
- Customizable user profiles and avatars
- Username-based user discovery
- Private messaging
- Group conversations
- Real-time text messaging
- Image and voice-message sharing
- Customizable themes
- Privacy controls and notifications

## Development Status

Project planning completed. Initial development setup underway.

## 🏗️ System Architecture

```mermaid
flowchart TD
    A["User's Browser"] --> B["React Frontend"]
    B -->|"HTTP requests"| C["Express Backend"]
    B <-->|"Real-time events"| D["Socket.IO"]
    C --> E["Application Logic"]
    D --> E
    E --> F["Prisma"]
    F --> G[("PostgreSQL Database")]
```