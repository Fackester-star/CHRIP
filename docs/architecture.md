# CHRIP System Architecture

```mermaid
flowchart TD
    A["User's Browser"] --> B["React Frontend"]
    B -->|"HTTP requests"| C["Express Backend"]
    B <-->|"Real-time events"| D["Socket.IO"]
    C --> E["Application Logic"]
    D --> E
    E --> F["Prisma"]
    F --> G[("PostgreSQL Database")]