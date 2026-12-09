import { X, Music, Trash2, ChevronUp, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { usePlayer } from "@/lib/player-context";
import { cn, formatDuration, generateGradient } from "@/lib/utils";

interface QueuePanelProps {
  open: boolean;
  onClose: () => void;
}

export function QueuePanel({ open, onClose }: QueuePanelProps) {
  const { currentSong, queue, removeFromQueue, moveQueueItem, clearQueue, playSong } = usePlayer();

  if (!open) return null;

  return (
    <div className="fixed top-0 right-0 bottom-24 w-80 bg-card border-l border-card-border z-40 flex flex-col">
      <div className="flex items-center justify-between p-4 border-b border-card-border">
        <h2 className="font-semibold text-lg">Queue</h2>
        <Button
          size="icon"
          variant="ghost"
          onClick={onClose}
          className="h-8 w-8"
          data-testid="button-close-queue"
        >
          <X className="w-5 h-5" />
        </Button>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-4">
          {currentSong && (
            <div className="mb-6">
              <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">
                Now Playing
              </h3>
              <div
                className="flex items-center gap-3 p-2 rounded-md bg-primary/10"
                data-testid="queue-now-playing"
              >
                <div
                  className={cn(
                    "w-12 h-12 rounded flex items-center justify-center flex-shrink-0 bg-gradient-to-br",
                    generateGradient(currentSong.album)
                  )}
                >
                  <Music className="w-5 h-5 text-white" />
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="font-medium text-sm truncate text-primary">
                    {currentSong.title}
                  </h4>
                  <p className="text-xs text-muted-foreground truncate">
                    {currentSong.artist}
                  </p>
                </div>
                <span className="text-xs text-muted-foreground">
                  {formatDuration(currentSong.duration)}
                </span>
              </div>
            </div>
          )}

          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Up Next ({queue.length})
              </h3>
              {queue.length > 0 && (
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={clearQueue}
                  className="h-7 text-xs text-muted-foreground"
                  data-testid="button-clear-queue"
                >
                  <Trash2 className="w-3 h-3 mr-1" />
                  Clear
                </Button>
              )}
            </div>

            {queue.length === 0 ? (
              <div className="py-8 text-center">
                <Music className="w-10 h-10 mx-auto text-muted-foreground/50 mb-3" />
                <p className="text-sm text-muted-foreground">Queue is empty</p>
                <p className="text-xs text-muted-foreground/70 mt-1">
                  Add songs to play next
                </p>
              </div>
            ) : (
              <div className="space-y-1">
                {queue.map((item, index) => (
                  <div
                    key={item.id}
                    className="group flex items-center gap-2 p-2 rounded-md hover-elevate transition-colors"
                    data-testid={`queue-item-${item.id}`}
                  >
                    <div className="flex flex-col gap-0.5">
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => moveQueueItem(item.id, "up")}
                        disabled={index === 0}
                        className="h-5 w-5 opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-30"
                        data-testid={`button-move-up-${item.id}`}
                      >
                        <ChevronUp className="w-3 h-3" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => moveQueueItem(item.id, "down")}
                        disabled={index === queue.length - 1}
                        className="h-5 w-5 opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-30"
                        data-testid={`button-move-down-${item.id}`}
                      >
                        <ChevronDown className="w-3 h-3" />
                      </Button>
                    </div>
                    <div
                      className={cn(
                        "w-10 h-10 rounded flex items-center justify-center flex-shrink-0 bg-gradient-to-br cursor-pointer",
                        generateGradient(item.song.album)
                      )}
                      onClick={() => playSong(item.song)}
                    >
                      <Music className="w-4 h-4 text-white" />
                    </div>
                    <div
                      className="min-w-0 flex-1 cursor-pointer"
                      onClick={() => playSong(item.song)}
                    >
                      <h4 className="font-medium text-sm truncate">
                        {item.song.title}
                      </h4>
                      <p className="text-xs text-muted-foreground truncate">
                        {item.song.artist}
                      </p>
                    </div>
                    <span className="text-xs text-muted-foreground mr-1">
                      {formatDuration(item.song.duration)}
                    </span>
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeFromQueue(item.id);
                      }}
                      className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity"
                      data-testid={`button-remove-queue-${item.id}`}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}
