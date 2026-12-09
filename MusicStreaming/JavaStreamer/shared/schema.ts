import { pgTable, text, varchar, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const songs = pgTable("songs", {
  id: varchar("id", { length: 36 }).primaryKey(),
  title: text("title").notNull(),
  artist: text("artist").notNull(),
  album: text("album").notNull(),
  duration: integer("duration").notNull(),
  coverUrl: text("cover_url"),
  audioUrl: text("audio_url").notNull(),
});

export const playlists = pgTable("playlists", {
  id: varchar("id", { length: 36 }).primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  coverUrl: text("cover_url"),
  songIds: text("song_ids").array(),
});

export const insertSongSchema = createInsertSchema(songs).omit({ id: true }).extend({
  coverUrl: z.string().optional().default(""),
});

export const insertPlaylistSchema = createInsertSchema(playlists).omit({ id: true }).extend({
  songIds: z.array(z.string()).optional().default([]),
  coverUrl: z.string().optional(),
  description: z.string().optional(),
});

export type Song = typeof songs.$inferSelect;
export type InsertSong = z.infer<typeof insertSongSchema>;
export type Playlist = typeof playlists.$inferSelect;
export type InsertPlaylist = z.infer<typeof insertPlaylistSchema>;

export interface QueueItem {
  id: string;
  song: Song;
  position: number;
}

export interface PlayerState {
  currentSong: Song | null;
  isPlaying: boolean;
  volume: number;
  progress: number;
  duration: number;
  shuffle: boolean;
  repeat: "none" | "one" | "all";
  queue: QueueItem[];
}
