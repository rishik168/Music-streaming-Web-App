import { useQuery } from "@tanstack/react-query";
import { Music, Loader2 } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { SongRow } from "@/components/song-card";
import type { Song } from "@shared/schema";

export default function Library() {
  const { data: songs = [], isLoading } = useQuery<Song[]>({
    queryKey: ["/api/songs"],
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      <div className="p-6 pb-0">
        <h1 className="text-3xl font-bold mb-2" data-testid="text-library-title">Your Library</h1>
        <p className="text-muted-foreground mb-6">
          {songs.length} {songs.length === 1 ? "song" : "songs"} in your library
        </p>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-6 pb-32">
          {songs.length === 0 ? (
            <div className="py-16 text-center">
              <Music className="w-16 h-16 mx-auto text-muted-foreground/30 mb-4" />
              <h2 className="text-xl font-semibold mb-2">Your library is empty</h2>
              <p className="text-muted-foreground">
                Songs you add will appear here
              </p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-[24px_minmax(200px,2fr)_minmax(150px,1fr)_minmax(150px,1fr)_60px] gap-4 px-4 py-2 text-xs font-medium text-muted-foreground uppercase tracking-wider border-b border-border mb-2">
                <span>#</span>
                <span>Title</span>
                <span>Album</span>
                <span></span>
                <span className="text-right">Duration</span>
              </div>
              <div className="space-y-1">
                {songs.map((song, index) => (
                  <SongRow key={song.id} song={song} index={index} />
                ))}
              </div>
            </>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
