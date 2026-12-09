import { useQuery } from "@tanstack/react-query";
import { Music, Play, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { SongCard } from "@/components/song-card";
import { usePlayer } from "@/lib/player-context";
import { cn, generateGradient } from "@/lib/utils";
import type { Song, Playlist } from "@shared/schema";

export default function Home() {
  const { playPlaylist } = usePlayer();

  const { data: songs = [], isLoading: songsLoading } = useQuery<Song[]>({
    queryKey: ["/api/songs"],
  });

  const { data: playlists = [], isLoading: playlistsLoading } = useQuery<Playlist[]>({
    queryKey: ["/api/playlists"],
  });

  const isLoading = songsLoading || playlistsLoading;

  const recentSongs = songs.slice(0, 10);
  const featuredPlaylist = playlists[0];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <ScrollArea className="h-full">
      <div className="p-6 pb-32">
        <section className="mb-10">
          <h1 className="text-3xl font-bold mb-2" data-testid="text-welcome">
            Good evening
          </h1>
          <p className="text-muted-foreground">
            Welcome back! Here's what's playing.
          </p>
        </section>

        {featuredPlaylist && (
          <section className="mb-10">
            <div
              className={cn(
                "relative rounded-xl overflow-hidden bg-gradient-to-br p-8",
                generateGradient(featuredPlaylist.name)
              )}
            >
              <div className="relative z-10 flex items-end gap-6">
                <div
                  className="w-48 h-48 rounded-lg bg-black/20 flex items-center justify-center flex-shrink-0"
                >
                  <Music className="w-20 h-20 text-white/80" />
                </div>
                <div className="flex-1 pb-2">
                  <p className="text-sm font-medium text-white/80 uppercase tracking-wider mb-2">
                    Featured Playlist
                  </p>
                  <h2 className="text-4xl font-bold text-white mb-3">
                    {featuredPlaylist.name}
                  </h2>
                  {featuredPlaylist.description && (
                    <p className="text-white/70 mb-4 line-clamp-2">
                      {featuredPlaylist.description}
                    </p>
                  )}
                  <div className="flex items-center gap-3">
                    <Button
                      size="lg"
                      className="rounded-full px-8"
                      onClick={() => {
                        const playlistSongs = songs.filter((s) =>
                          featuredPlaylist.songIds.includes(s.id)
                        );
                        playPlaylist(playlistSongs);
                      }}
                      data-testid="button-play-featured"
                    >
                      <Play className="w-5 h-5 mr-2" />
                      Play
                    </Button>
                    <span className="text-sm text-white/70">
                      {featuredPlaylist.songIds.length} songs
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        <section className="mb-10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold" data-testid="text-section-recently-added">
              Recently Added
            </h2>
          </div>
          {recentSongs.length === 0 ? (
            <div className="py-12 text-center bg-card rounded-lg">
              <Music className="w-12 h-12 mx-auto text-muted-foreground/50 mb-4" />
              <h3 className="text-lg font-medium mb-2">No songs yet</h3>
              <p className="text-muted-foreground">
                Your music library is empty. Songs will appear here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {recentSongs.map((song) => (
                <SongCard key={song.id} song={song} />
              ))}
            </div>
          )}
        </section>

        {songs.length > 10 && (
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">All Songs</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {songs.slice(10).map((song) => (
                <SongCard key={song.id} song={song} />
              ))}
            </div>
          </section>
        )}
      </div>
    </ScrollArea>
  );
}
