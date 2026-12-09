import { useMemo } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useParams, useLocation } from "wouter";
import {
  Play,
  Shuffle,
  MoreHorizontal,
  Trash2,
  Edit2,
  Music,
  ListMusic,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SongRow } from "@/components/song-card";
import { usePlayer } from "@/lib/player-context";
import { useToast } from "@/hooks/use-toast";
import { cn, formatDuration, generateGradient } from "@/lib/utils";
import { queryClient, apiRequest } from "@/lib/queryClient";
import type { Song, Playlist } from "@shared/schema";

export default function PlaylistPage() {
  const { id } = useParams<{ id: string }>();
  const [, setLocation] = useLocation();
  const { playPlaylist, toggleShuffle, shuffle } = usePlayer();
  const { toast } = useToast();

  const { data: playlist, isLoading: playlistLoading } = useQuery<Playlist>({
    queryKey: ["/api/playlists", id],
  });

  const { data: allSongs = [], isLoading: songsLoading } = useQuery<Song[]>({
    queryKey: ["/api/songs"],
  });

  const deleteMutation = useMutation({
    mutationFn: async () => {
      await apiRequest("DELETE", `/api/playlists/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/playlists"] });
      toast({
        title: "Playlist deleted",
        description: "The playlist has been removed from your library.",
      });
      setLocation("/");
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete playlist. Please try again.",
        variant: "destructive",
      });
    },
  });

  const playlistSongs = useMemo(() => {
    if (!playlist || !playlist.songIds) return [];
    return playlist.songIds
      .map((songId) => allSongs.find((s) => s.id === songId))
      .filter((s): s is Song => s !== undefined);
  }, [playlist, allSongs]);

  const totalDuration = useMemo(() => {
    return playlistSongs.reduce((acc, song) => acc + song.duration, 0);
  }, [playlistSongs]);

  const isLoading = playlistLoading || songsLoading;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!playlist) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <ListMusic className="w-16 h-16 mx-auto text-muted-foreground/30 mb-4" />
          <h2 className="text-xl font-semibold mb-2">Playlist not found</h2>
          <p className="text-muted-foreground">
            This playlist may have been deleted.
          </p>
          <Button
            variant="outline"
            className="mt-4"
            onClick={() => setLocation("/")}
          >
            Go Home
          </Button>
        </div>
      </div>
    );
  }

  const handlePlay = () => {
    if (playlistSongs.length > 0) {
      playPlaylist(playlistSongs);
    }
  };

  const handleShufflePlay = () => {
    if (playlistSongs.length > 0) {
      const shuffled = [...playlistSongs].sort(() => Math.random() - 0.5);
      playPlaylist(shuffled);
      if (!shuffle) toggleShuffle();
    }
  };

  return (
    <ScrollArea className="h-full">
      <div className="pb-32">
        <div
          className={cn(
            "p-6 pb-8 bg-gradient-to-b",
            generateGradient(playlist.name).replace("to-", "to-background from-")
          )}
        >
          <div className="flex items-end gap-6">
            <div
              className={cn(
                "w-56 h-56 rounded-lg flex items-center justify-center flex-shrink-0 shadow-xl bg-gradient-to-br",
                generateGradient(playlist.name)
              )}
            >
              <ListMusic className="w-24 h-24 text-white/80" />
            </div>
            <div className="flex-1 pb-2">
              <p className="text-sm font-medium uppercase tracking-wider mb-2">
                Playlist
              </p>
              <h1
                className="text-4xl md:text-5xl font-bold mb-4"
                data-testid="text-playlist-name"
              >
                {playlist.name}
              </h1>
              {playlist.description && (
                <p
                  className="text-muted-foreground mb-3 line-clamp-2"
                  data-testid="text-playlist-description"
                >
                  {playlist.description}
                </p>
              )}
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="font-medium text-foreground">
                  {playlistSongs.length} songs
                </span>
                <span className="text-muted-foreground/50">•</span>
                <span>{formatDuration(totalDuration)}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-center gap-4 mb-6">
            <Button
              size="lg"
              className="rounded-full px-8"
              onClick={handlePlay}
              disabled={playlistSongs.length === 0}
              data-testid="button-play-playlist"
            >
              <Play className="w-5 h-5 mr-2" />
              Play
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full px-8"
              onClick={handleShufflePlay}
              disabled={playlistSongs.length === 0}
              data-testid="button-shuffle-playlist"
            >
              <Shuffle className="w-5 h-5 mr-2" />
              Shuffle
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  size="icon"
                  variant="ghost"
                  data-testid="button-playlist-menu"
                >
                  <MoreHorizontal className="w-5 h-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuItem
                  className="text-destructive"
                  onClick={() => deleteMutation.mutate()}
                  data-testid="button-delete-playlist"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete Playlist
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {playlistSongs.length === 0 ? (
            <div className="py-16 text-center bg-card rounded-lg">
              <Music className="w-12 h-12 mx-auto text-muted-foreground/50 mb-4" />
              <h3 className="text-lg font-medium mb-2">No songs in this playlist</h3>
              <p className="text-muted-foreground">
                Add songs from your library to get started.
              </p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-[24px_minmax(200px,2fr)_minmax(150px,1fr)_60px] gap-4 px-4 py-2 text-xs font-medium text-muted-foreground uppercase tracking-wider border-b border-border mb-2">
                <span>#</span>
                <span>Title</span>
                <span></span>
                <span className="text-right">Duration</span>
              </div>
              <div className="space-y-1">
                {playlistSongs.map((song, index) => (
                  <SongRow key={song.id} song={song} index={index} showAlbum={false} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </ScrollArea>
  );
}
