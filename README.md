# TMDB Movie App

A full-stack movie application to browse popular movies, search in real time, and view movie details — built with React and Express.js.

## Tech Stack

| Frontend | Backend |
|---|---|
| React + Vite | Node.js + Express.js |
| Tailwind CSS | TMDB API |

## API Endpoints

```
GET /popular           → Popular movies
GET /search?name=      → Search movies
GET /detail?id=        → Movie details
```

## Setup

```bash
git clone https://github.com/Anubhav505/moviebase.git
```

**Backend**
```bash
cd backend
npm install
```

Create `.env`:
```
TMDB_TOKEN=your_tmdb_bearer_token
```

```bash
node app.js         # runs on http://localhost:3000
```

**Frontend**
```bash
cd frontend
npm install
npm run dev         # runs on http://localhost:5173
```

## Author

Anubhav