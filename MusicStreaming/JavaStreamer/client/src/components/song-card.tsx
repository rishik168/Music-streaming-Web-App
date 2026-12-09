import { Play, Pause, Plus, Music } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePlayer } from "@/lib/player-context";
import { cn, formatDuration, generateGradient } from "@/lib/utils";
import type { Song } from "@shared/schema";

interface SongCardProps {
  song: Song;
  showAddToQueue?: boolean;
}

export function SongCard({ song, showAddToQueue = true }: SongCardProps) {
  const { currentSong, isPlaying, playSong, pauseSong, addToQueue } = usePlayer();
  const isCurrentSong = currentSong?.id === song.id;

  const handlePlayClick = () => {
    if (isCurrentSong && isPlaying) {
      pauseSong();
    } else {
      playSong(song);
    }
  };

  return (
    <div
      className="group relative bg-card rounded-lg p-3 hover-elevate transition-colors cursor-pointer"
      data-testid={`card-song-${song.id}`}
    >
      <div className="aspect-square relative mb-3 rounded-md overflow-hidden">
        <div
          className={cn(
            "w-full h-full bg-gradient-to-br flex items-center justify-center",
            generateGradient(song.album)
          )}
        >
          <Music className="w-12 h-12 text-white/80" />
        </div>
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <Button
            size="icon"
            variant="default"
            onClick={handlePlayClick}
            className="h-12 w-12 rounded-full shadow-lg"
            data-testid={`button-play-song-${song.id}`}
          >
            {isCurrentSong && isPlaying ? (
              <Pause className="w-5 h-5" />
            ) : (
              <Play className="w-5 h-5 ml-0.5" />
            )}
          </Button>
        </div>
      </div>
      <div className="min-w-0">
        <h3
          className={cn(
            "font-semibold text-sm truncate mb-0.5",
            isCurrentSong ? "text-primary" : "text-card-foreground"
          )}
          data-testid={`text-song-title-${song.id}`}
        >
          {song.title}
        </h3>
        <p
          className="text-xs text-muted-foreground truncate"
          data-testid={`text-song-artist-${song.id}`}
        >
          {song.artist}
        </p>
      </div>
      {showAddToQueue && (
        <Button
          size="icon"
          variant="ghost"
          onClick={(e) => {
            e.stopPropagation();
            addToQueue(song);
          }}
          className="absolute top-2 right-2 h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
          data-testid={`button-add-queue-${song.id}`}
        >
          <Plus className="w-4 h-4" />
        </Button>
      )}
    </div>
  );
}

interface SongRowProps {
  song: Song;
  index: number;
  showAlbum?: boolean;
}

export function SongRow({ song, index, showAlbum = true }: SongRowProps) {
  const { currentSong, isPlaying, playSong, pauseSong, addToQueue } = usePlayer();
  const isCurrentSong = currentSong?.id === song.id;

  const handlePlayClick = () => {
    if (isCurrentSong && isPlaying) {
      pauseSong();
    } else {
      playSong(song);
    }
  };

  return (
    <div
      className={cn(
        "group grid gap-4 px-4 py-2 rounded-md hover-elevate transition-colors items-center",
        showAlbum
          ? "grid-cols-[24px_minmax(200px,2fr)_minmax(150px,1fr)_minmax(150px,1fr)_60px]"
          : "grid-cols-[24px_minmax(200px,2fr)_minmax(150px,1fr)_60px]"
      )}
      data-testid={`row-song-${song.id}`}
    >
      <div className="flex items-center justify-center w-6">
        <span
          className={cn(
            "text-sm group-hover:hidden",
            isCurrentSong ? "text-primary font-medium" : "text-muted-foreground"
          )}
        >
          {index + 1}
        </span>
        <button
          onClick={handlePlayClick}
          className="hidden group-hover:flex items-center justify-center"
          data-testid={`button-play-row-${song.id}`}
        >
          {isCurrentSong && isPlaying ? (
            <Pause className="w-4 h-4 text-primary" />
          ) : (
            <Play className="w-4 h-4" />
          )}
        </button>
      </div>

      <div className="flex items-center gap-3 min-w-0">
        <div
          className={cn(
            "w-10 h-10 rounded flex items-center justify-center flex-shrink-0 bg-gradient-to-br",
            generateGradient(song.album)
          )}
        >
          <Music className="w-4 h-4 text-white" />
        </div>
        <div className="min-w-0">
          <h4
            className={cn(
              "font-medium text-sm truncate",
              isCurrentSong ? "text-primary" : "text-foreground"
            )}
          >
            {song.title}
          </h4>
          <p className="text-xs text-muted-foreground truncate">{song.artist}</p>
        </div>
      </div>

      {showAlbum && (
        <span className="text-sm text-muted-foreground truncate">{song.album}</span>
      )}

      <div className="flex items-center gap-2">
        <Button
          size="icon"
          variant="ghost"
          onClick={() => addToQueue(song)}
          className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
          data-testid={`button-add-queue-row-${song.id}`}
        >
          <Plus className="w-4 h-4" />
        </Button>
      </div>

      <span className="text-sm text-muted-foreground text-right">
        {formatDuration(song.duration)}
      </span>
    </div>
  );
}
