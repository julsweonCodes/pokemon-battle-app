# 🧩 Monster Battle Tournament

A full-stack web application for simulating and managing Pokémon-style battles and tournaments. This project enables users to create and manage Pokémon, initiate real-time battles, track statistics, and benchmark performance under various configurations.

---

## ⚙️ About This Project

The application includes the following core features:

### 🐾 Pokemon Management
- Create and manage custom Pokémon characters from the `/pokemon` page.
- Add stats like health, strength, defense, and speed.

### ⚔️ Battle Simulator
- Engage in real-time one-on-one battles from the `/battle` page.
- Watch live battle logs update as the match progresses.
- Use "Auto Battler" mode to simulate ongoing battles every ~2 seconds.

### 🏆 Tournament System
- Create and manage tournaments via the `/tournaments` page.
- View tournament brackets and outcomes in real-time.

### 📊 Statistics
- Visit `/statistics` to view overall performance and win/loss rates of all Pokémon.

### 🧪 Performance Benchmarking
- Admin-only route `/admin/performance` allows testing cache performance under load.
- Dexie.js (IndexedDB) is used on the client-side to cache data and improve responsiveness.

---

## 🧱 Project Structure

The project is built with a modern full-stack setup using Next.js, Prisma ORM, PostgreSQL, and Docker.

```plaintext
├── prisma/                 # Prisma schema and database migrations
├── public/                 # Static assets
├── src/
│   ├── app/                # Next.js app directory (routing, pages)
│   ├── components/         # Reusable UI components (buttons, layout, etc.)
│   ├── db/                 # Prisma client and DB access helpers
│   ├── lib/                # Utility functions and caching logic (e.g. Dexie.js)
│   ├── services/           # Business logic (battle service, tournament service, etc.)
│   ├── types/              # TypeScript interfaces for Pokémon, battles, and stats
│   └── styles/             # Global and component-specific CSS
├── .env                    # Environment variable config
├── docker-compose.yml     # Container orchestration
├── Dockerfile              # Multi-stage build for Next.js app
├── package.json            # Project dependencies and scripts
└── README.md               # Project documentation
