# Melodify - Music Streaming Web Application

## Overview
Melodify is a modern music streaming web application built with React, Express, and TypeScript. It features a sleek dark theme with purple accent colors, inspired by popular music streaming services like Spotify.

## Recent Changes
- **November 28, 2025**: Initial MVP implementation
  - Created music player with play/pause, skip, volume, shuffle, and repeat controls
  - Implemented sidebar navigation with playlist management
  - Built song library with card and row views
  - Added search functionality with filters
  - Created queue panel for managing upcoming tracks
  - Seeded with sample songs for demo purposes

## Project Architecture

### Frontend (`client/src/`)
- **App.tsx**: Main application with routing and layout using SidebarProvider
- **lib/player-context.tsx**: Global audio player state management using React Context
- **lib/queryClient.ts**: TanStack Query configuration for API calls
- **components/**:
  - `app-sidebar.tsx`: Navigation sidebar with playlist list
  - `music-player.tsx`: Fixed bottom player bar with controls
  - `song-card.tsx`: Song display components (card and row variants)
  - `queue-panel.tsx`: Right-side queue management panel
  - `search-bar.tsx`: Search input component
  - `playlist-dialog.tsx`: Modal for creating/editing playlists
- **pages/**:
  - `home.tsx`: Main landing page with featured playlist and recent songs
  - `search.tsx`: Search page with filters (songs, albums, artists, playlists)
  - `library.tsx`: Full song library in table format
  - `playlist.tsx`: Individual playlist detail view

### Backend (`server/`)
- **routes.ts**: API endpoints for songs and playlists CRUD operations
- **storage.ts**: In-memory storage with sample data

### Shared (`shared/`)
- **schema.ts**: TypeScript types and Zod schemas for songs, playlists, and player state

## API Endpoints

### Songs
- `GET /api/songs` - Get all songs
- `GET /api/songs/:id` - Get single song
- `POST /api/songs` - Create song
- `DELETE /api/songs/:id` - Delete song

### Playlists
- `GET /api/playlists` - Get all playlists
- `GET /api/playlists/:id` - Get single playlist
- `POST /api/playlists` - Create playlist
- `PATCH /api/playlists/:id` - Update playlist
- `DELETE /api/playlists/:id` - Delete playlist
- `POST /api/playlists/:id/songs` - Add song to playlist
- `DELETE /api/playlists/:id/songs/:songId` - Remove song from playlist

### Search
- `GET /api/search?q=query` - Search songs and playlists

## Design System
- **Primary Color**: Purple (HSL 271 91% 65%)
- **Font**: Inter
- **Theme**: Dark mode by default
- **Layout**: Sidebar navigation, main content area, fixed bottom player

## Key Features
1. **Audio Player**: HTML5 Audio with full playback controls
2. **Queue Management**: Add, remove, and reorder tracks in queue
3. **Playlists**: Create, edit, and delete custom playlists
4. **Search**: Filter by songs, albums, artists, and playlists
5. **Responsive Design**: Adapts to different screen sizes

## Running the Application
```bash
npm run dev
```
This starts both the Express backend and Vite frontend on port 5000.
