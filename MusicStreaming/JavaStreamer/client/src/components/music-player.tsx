import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Shuffle,
  Repeat,
  Repeat1,
  ListMusic,
  Music,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { usePlayer } from "@/lib/player-context";
import { cn, formatDuration, generateGradient } from "@/lib/utils";

interface MusicPlayerProps {
  onQueueClick: () => void;
  queueOpen: boolean;
}

export function MusicPlayer({ onQueueClick, queueOpen }: MusicPlayerProps) {
  const {
    currentSong,
    isPlaying,
    volume,
    progress,
    duration,
    shuffle,
    repeat,
    togglePlay,
    nextSong,
    previousSong,
    setVolume,
    seekTo,
    toggleShuffle,
    toggleRepeat,
  } = usePlayer();

  const handleVolumeChange = (value: number[]) => {
    setVolume(value[0]);
  };

  const handleProgressChange = (value: number[]) => {
    seekTo(value[0]);
  };

  const toggleMute = () => {
    setVolume(volume > 0 ? 0 : 0.7);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 h-24 bg-card border-t border-card-border z-50">
      <div className="h-full px-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 w-[30%] min-w-[180px]">
          {currentSong ? (
            <>
              <div
                className={cn(
                  "w-14 h-14 rounded-md flex items-center justify-center flex-shrink-0 bg-gradient-to-br",
                  generateGradient(currentSong.album)
                )}
              >
                <Music className="w-6 h-6 text-white" />
              </div>
              <div className="min-w-0">
                <h4
                  className="font-semibold text-sm text-card-foreground truncate"
                  data-testid="text-now-playing-title"
                >
                  {currentSong.title}
                </h4>
                <p
                  className="text-xs text-muted-foreground truncate"
                  data-testid="text-now-playing-artist"
                >
                  {currentSong.artist}
                </p>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-md bg-muted flex items-center justify-center flex-shrink-0">
                <Music className="w-6 h-6 text-muted-foreground" />
              </div>
              <div>
                <h4 className="font-semibold text-sm text-muted-foreground">
                  No track playing
                </h4>
                <p className="text-xs text-muted-foreground/70">
                  Select a song to play
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col items-center gap-1 flex-1 max-w-[600px]">
          <div className="flex items-center gap-2">
            <Button
              size="icon"
              variant="ghost"
              onClick={toggleShuffle}
              className={cn(
                "h-8 w-8",
                shuffle && "text-primary"
              )}
              data-testid="button-shuffle"
            >
              <Shuffle className="w-4 h-4" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              onClick={previousSong}
              className="h-8 w-8"
              data-testid="button-previous"
            >
              <SkipBack className="w-5 h-5" />
            </Button>
            <Button
              size="icon"
              variant="default"
              onClick={togglePlay}
              disabled={!currentSong}
              className="h-10 w-10 rounded-full"
              data-testid="button-play-pause"
            >
              {isPlaying ? (
                <Pause className="w-5 h-5" />
              ) : (
                <Play className="w-5 h-5 ml-0.5" />
              )}
            </Button>
            <Button
              size="icon"
              variant="ghost"
              onClick={nextSong}
              className="h-8 w-8"
              data-testid="button-next"
            >
              <SkipForward className="w-5 h-5" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              onClick={toggleRepeat}
              className={cn(
                "h-8 w-8",
                repeat !== "none" && "text-primary"
              )}
              data-testid="button-repeat"
            >
              {repeat === "one" ? (
                <Repeat1 className="w-4 h-4" />
              ) : (
                <Repeat className="w-4 h-4" />
              )}
            </Button>
          </div>
          <div className="flex items-center gap-3 w-full">
            <span
              className="text-xs text-muted-foreground w-12 text-right tabular-nums"
              data-testid="text-current-time"
            >
              {formatDuration(progress)}
            </span>
            <div className="flex-1 group">
              <Slider
                value={[progress]}
                max={duration || 100}
                step={0.1}
                onValueChange={handleProgressChange}
                className="cursor-pointer [&>span:first-child]:h-1 [&>span:first-child]:bg-muted [&_[role=slider]]:h-3 [&_[role=slider]]:w-3 [&_[role=slider]]:opacity-0 group-hover:[&_[role=slider]]:opacity-100 [&_[role=slider]]:transition-opacity"
                data-testid="slider-progress"
              />
            </div>
            <span
              className="text-xs text-muted-foreground w-12 tabular-nums"
              data-testid="text-total-time"
            >
              {formatDuration(duration)}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 w-[30%] justify-end min-w-[180px]">
          <Button
            size="icon"
            variant="ghost"
            onClick={onQueueClick}
            className={cn(
              "h-8 w-8",
              queueOpen && "text-primary"
            )}
            data-testid="button-queue"
          >
            <ListMusic className="w-5 h-5" />
          </Button>
          <div className="flex items-center gap-2 w-32">
            <Button
              size="icon"
              variant="ghost"
              onClick={toggleMute}
              className="h-8 w-8"
              data-testid="button-volume"
            >
              {volume === 0 ? (
                <VolumeX className="w-5 h-5" />
              ) : (
                <Volume2 className="w-5 h-5" />
              )}
            </Button>
            <Slider
              value={[volume]}
              max={1}
              step={0.01}
              onValueChange={handleVolumeChange}
              className="flex-1"
              data-testid="slider-volume"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
