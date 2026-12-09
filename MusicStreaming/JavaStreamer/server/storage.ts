import type { Song, InsertSong, Playlist, InsertPlaylist } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getAllSongs(): Promise<Song[]>;
  getSong(id: string): Promise<Song | undefined>;
  createSong(song: InsertSong): Promise<Song>;
  deleteSong(id: string): Promise<boolean>;

  getAllPlaylists(): Promise<Playlist[]>;
  getPlaylist(id: string): Promise<Playlist | undefined>;
  createPlaylist(playlist: InsertPlaylist): Promise<Playlist>;
  updatePlaylist(id: string, data: Partial<InsertPlaylist>): Promise<Playlist | undefined>;
  deletePlaylist(id: string): Promise<boolean>;
  addSongToPlaylist(playlistId: string, songId: string): Promise<Playlist | undefined>;
  removeSongFromPlaylist(playlistId: string, songId: string): Promise<Playlist | undefined>;
}

export class MemStorage implements IStorage {
  private songs: Map<string, Song>;
  private playlists: Map<string, Playlist>;

  constructor() {
    this.songs = new Map();
    this.playlists = new Map();
    this.seedData();
  }

  private seedData() {
    const sampleSongs: Song[] = [
      {
        id: "song-1",
        title: "Midnight Dreams",
        artist: "Aurora Skies",
        album: "Neon Nights",
        duration: 234,
        coverUrl: null,
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
      },
      {
        id: "song-2",
        title: "Electric Soul",
        artist: "The Voltage",
        album: "Power Surge",
        duration: 198,
        coverUrl: null,
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
      },
      {
        id: "song-3",
        title: "Cosmic Journey",
        artist: "Starlight",
        album: "Galaxies Away",
        duration: 267,
        coverUrl: null,
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
      },
      {
        id: "song-4",
        title: "Urban Pulse",
        artist: "City Beats",
        album: "Street Rhythms",
        duration: 212,
        coverUrl: null,
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
      },
      {
        id: "song-5",
        title: "Ocean Waves",
        artist: "Seabreeze",
        album: "Coastal Vibes",
        duration: 289,
        coverUrl: null,
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
      },
      {
        id: "song-6",
        title: "Mountain Echo",
        artist: "Highland",
        album: "Peak Experience",
        duration: 245,
        coverUrl: null,
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
      },
      {
        id: "song-7",
        title: "Desert Wind",
        artist: "Sahara",
        album: "Dune Songs",
        duration: 223,
        coverUrl: null,
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
      },
      {
        id: "song-8",
        title: "Forest Whisper",
        artist: "Woodland",
        album: "Nature's Call",
        duration: 256,
        coverUrl: null,
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
      },
      {
        id: "song-9",
        title: "City Lights",
        artist: "Metro Sound",
        album: "Downtown",
        duration: 201,
        coverUrl: null,
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",
      },
      {
        id: "song-10",
        title: "Sunset Boulevard",
        artist: "Golden Hour",
        album: "Evening Glory",
        duration: 278,
        coverUrl: null,
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3",
      },
      {
        id: "song-11",
        title: "Raindrops",
        artist: "Storm Chaser",
        album: "Weather Patterns",
        duration: 189,
        coverUrl: null,
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3",
      },
      {
        id: "song-12",
        title: "Stargazer",
        artist: "Night Owl",
        album: "Constellation",
        duration: 312,
        coverUrl: null,
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3",
      },
    ];

    sampleSongs.forEach((song) => {
      this.songs.set(song.id, song);
    });

    const samplePlaylists: Playlist[] = [
      {
        id: "playlist-1",
        name: "Chill Vibes",
        description: "Relaxing tunes to unwind after a long day",
        coverUrl: null,
        songIds: ["song-1", "song-5", "song-8", "song-10"],
      },
      {
        id: "playlist-2",
        name: "Energy Boost",
        description: "High-energy tracks to keep you moving",
        coverUrl: null,
        songIds: ["song-2", "song-4", "song-6", "song-9"],
      },
      {
        id: "playlist-3",
        name: "Late Night",
        description: "Perfect soundtrack for those midnight moments",
        coverUrl: null,
        songIds: ["song-3", "song-7", "song-11", "song-12"],
      },
    ];

    samplePlaylists.forEach((playlist) => {
      this.playlists.set(playlist.id, playlist);
    });
  }

  async getAllSongs(): Promise<Song[]> {
    return Array.from(this.songs.values());
  }

  async getSong(id: string): Promise<Song | undefined> {
    return this.songs.get(id);
  }

  async createSong(insertSong: InsertSong): Promise<Song> {
    const id = randomUUID();
    const song: Song = { 
      id,
      title: insertSong.title,
      artist: insertSong.artist,
      album: insertSong.album,
      duration: insertSong.duration,
      coverUrl: insertSong.coverUrl || null,
      audioUrl: insertSong.audioUrl,
    };
    this.songs.set(id, song);
    return song;
  }

  async deleteSong(id: string): Promise<boolean> {
    return this.songs.delete(id);
  }

  async getAllPlaylists(): Promise<Playlist[]> {
    return Array.from(this.playlists.values());
  }

  async getPlaylist(id: string): Promise<Playlist | undefined> {
    return this.playlists.get(id);
  }

  async createPlaylist(insertPlaylist: InsertPlaylist): Promise<Playlist> {
    const id = randomUUID();
    const playlist: Playlist = {
      id,
      name: insertPlaylist.name,
      description: insertPlaylist.description || null,
      coverUrl: insertPlaylist.coverUrl || null,
      songIds: insertPlaylist.songIds || [],
    };
    this.playlists.set(id, playlist);
    return playlist;
  }

  async updatePlaylist(id: string, data: Partial<InsertPlaylist>): Promise<Playlist | undefined> {
    const playlist = this.playlists.get(id);
    if (!playlist) return undefined;

    const updatedPlaylist: Playlist = {
      ...playlist,
      name: data.name ?? playlist.name,
      description: data.description !== undefined ? data.description : playlist.description,
      coverUrl: data.coverUrl !== undefined ? data.coverUrl : playlist.coverUrl,
      songIds: data.songIds ?? playlist.songIds,
    };
    this.playlists.set(id, updatedPlaylist);
    return updatedPlaylist;
  }

  async deletePlaylist(id: string): Promise<boolean> {
    return this.playlists.delete(id);
  }

  async addSongToPlaylist(playlistId: string, songId: string): Promise<Playlist | undefined> {
    const playlist = this.playlists.get(playlistId);
    if (!playlist) return undefined;

    const songIds = playlist.songIds || [];
    if (!songIds.includes(songId)) {
      songIds.push(songId);
      const updatedPlaylist = { ...playlist, songIds };
      this.playlists.set(playlistId, updatedPlaylist);
      return updatedPlaylist;
    }
    return playlist;
  }

  async removeSongFromPlaylist(playlistId: string, songId: string): Promise<Playlist | undefined> {
    const playlist = this.playlists.get(playlistId);
    if (!playlist) return undefined;

    const songIds = (playlist.songIds || []).filter((id) => id !== songId);
    const updatedPlaylist = { ...playlist, songIds };
    this.playlists.set(playlistId, updatedPlaylist);
    return updatedPlaylist;
  }
}

export const storage = new MemStorage();
