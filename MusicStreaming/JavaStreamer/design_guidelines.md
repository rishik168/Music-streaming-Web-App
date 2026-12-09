# Music Streaming Web App - Design Guidelines

## Design Approach
**Reference-Based**: Drawing inspiration from Spotify, Apple Music, and YouTube Music to create a modern, immersive music streaming experience focused on visual appeal and emotional engagement with content.

## Core Design Principles
- **Content-First**: Album artwork and music visuals drive the aesthetic
- **Immersive Experience**: Dark interface that lets content shine
- **Immediate Accessibility**: Player controls always visible and within reach
- **Visual Hierarchy**: Clear distinction between primary actions and supporting information

## Typography System
**Font Stack**: Inter (via Google Fonts CDN)
- **Headings**: font-bold, text-2xl to text-4xl
- **Song/Album Titles**: font-semibold, text-base to text-lg
- **Artist Names**: font-medium, text-sm with reduced opacity
- **Metadata** (duration, date): font-normal, text-xs with muted treatment
- **Button/UI Text**: font-medium, text-sm

## Layout System
**Spacing Primitives**: Use Tailwind units of 2, 3, 4, 6, and 8
- Tight spacing (p-2, gap-2): Within player controls, icon groupings
- Standard spacing (p-4, gap-4): Card padding, form elements
- Section spacing (p-6, p-8): Content areas, main containers

**Grid Strategy**:
- Music Library: grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 for album/playlist cards
- Queue/Playlist Details: Single column list with hover states
- Search Results: Mixed layout with featured content + grid

## Component Architecture

### Navigation Structure
**Sidebar Navigation** (fixed left, ~240px width):
- Logo/brand at top
- Primary navigation: Home, Search, Library, Playlists
- User playlists list with scroll
- Profile/settings at bottom

### Music Player (Fixed Bottom)
**Persistent Player Bar** (h-20 to h-24):
- Left section: Current track info (album art thumbnail 56x56px, song title, artist)
- Center section: Playback controls (previous, play/pause, next, shuffle, repeat)
- Right section: Volume control, queue toggle, additional options
- Progress bar spans full width above controls with time stamps

### Album/Playlist Cards
- Square aspect ratio with rounded corners (rounded-lg)
- Album artwork as primary visual
- Overlay play button on hover (64x64px, centered, with blur backdrop)
- Title and artist text below image
- Spacing: gap-4 between cards, p-3 internal padding

### Library Views
**Album/Playlist Detail Pages**:
- Hero section: Large album art (280x280px), title, artist, metadata, primary play button
- Track listing: Table layout with columns for #, title, artist, album, duration
- Alternating row backgrounds for readability
- Inline play button on row hover

### Search Interface
- Prominent search bar at top (h-12, rounded-full)
- Filter tabs: All, Songs, Albums, Artists, Playlists
- Results organized by category with horizontal scrolling sections

### Queue/Now Playing
**Sidebar Panel** (toggleable, slides from right, ~320px):
- Current track highlighted
- Drag handles for reordering
- Remove buttons on hover
- Clear queue option at bottom

## Icons
**Heroicons** (via CDN) - outline style for general UI, solid for active states
- Player controls: play, pause, forward, backward, shuffle, repeat
- Navigation: home, search, library, musical-note
- Actions: heart, plus, ellipsis-horizontal, queue-list

## Images
**Primary Imagery**: Album artwork throughout (square format)
- Hero sections: 280x280px to 400x400px artwork on detail pages
- Card grids: 180x180px to 200x200px
- Player thumbnail: 56x56px
- Placeholder: Music note icon on gradient background for missing artwork

**No large hero images** - Content is hero (album art grid or featured playlists)

## Interaction Patterns
- **Card Hover**: Slight scale (scale-105), shadow increase, overlay play button appears
- **Player Controls**: Scale on active press (scale-95), no hover states beyond cursor change
- **Row Selection**: Background highlight on hover in track lists
- **Buttons on Images**: Blur backdrop (backdrop-blur-md), no hover color changes
- **Drag Interactions**: Visual feedback during queue reordering with opacity changes

## Special Features
- **Audio Visualization**: Simple waveform or bars near player (decorative, not distracting)
- **Progress Scrubbing**: Smooth seek with time tooltip on hover
- **Volume Control**: Slider with mute toggle
- **Playlist Creation**: Modal with form for title, description, artwork upload

## Accessibility
- Keyboard shortcuts for play/pause (spacebar), skip (arrow keys)
- ARIA labels on all player controls
- Focus indicators on all interactive elements
- Sufficient contrast for text on artwork overlays (text shadows or blur backdrops)

This design creates an immersive, content-rich music streaming experience that feels familiar yet polished, prioritizing ease of use and visual appeal.