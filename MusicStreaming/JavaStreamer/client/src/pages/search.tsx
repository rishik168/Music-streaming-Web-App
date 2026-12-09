import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Music, Disc3, User2, ListMusic, Loader2 } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SearchBar } from "@/components/search-bar";
import { SongCard, SongRow } from "@/components/song-card";
import { cn, generateGradient } from "@/lib/utils";
import type { Song, Playlist } from "@shared/schema";

type FilterType = "all" | "songs" | "albums" | "artists" | "playlists";

export default function Search() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<FilterType>("all");

  const { data: songs = [], isLoading: songsLoading } = useQuery<Song[]>({
    queryKey: ["/api/songs"],
  });

  const { data: playlists = [], isLoading: playlistsLoading } = useQuery<Playlist[]>({
    queryKey: ["/api/playlists"],
  });

  const isLoading = songsLoading || playlistsLoading;

  const filteredResults = useMemo(() => {
    const searchQuery = query.toLowerCase().trim();
    if (!searchQuery) {
      return { songs: [], albums: [], artists: [], playlists: [] };
    }

    const matchedSongs = songs.filter(
      (song) =>
        song.title.toLowerCase().includes(searchQuery) ||
        song.artist.toLowerCase().includes(searchQuery) ||
        song.album.toLowerCase().includes(searchQuery)
    );

    const uniqueAlbums = [...new Set(matchedSongs.map((s) => s.album))];
    const uniqueArtists = [...new Set(matchedSongs.map((s) => s.artist))];

    const matchedPlaylists = playlists.filter(
      (p) =>
        p.name.toLowerCase().includes(searchQuery) ||
        (p.description && p.description.toLowerCase().includes(searchQuery))
    );

    return {
      songs: matchedSongs,
      albums: uniqueAlbums,
      artists: uniqueArtists,
      playlists: matchedPlaylists,
    };
  }, [query, songs, playlists]);

  const hasResults =
    filteredResults.songs.length > 0 ||
    filteredResults.albums.length > 0 ||
    filteredResults.artists.length > 0 ||
    filteredResults.playlists.length > 0;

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
        <h1 className="text-3xl font-bold mb-6" data-testid="text-search-title">Search</h1>
        <SearchBar value={query} onChange={setQuery} />

        {query && (
          <Tabs
            value={filter}
            onValueChange={(v) => setFilter(v as FilterType)}
            className="mt-6"
          >
            <TabsList>
              <TabsTrigger value="all" data-testid="tab-all">All</TabsTrigger>
              <TabsTrigger value="songs" data-testid="tab-songs">Songs</TabsTrigger>
              <TabsTrigger value="albums" data-testid="tab-albums">Albums</TabsTrigger>
              <TabsTrigger value="artists" data-testid="tab-artists">Artists</TabsTrigger>
              <TabsTrigger value="playlists" data-testid="tab-playlists">Playlists</TabsTrigger>
            </TabsList>
          </Tabs>
        )}
      </div>

      <ScrollArea className="flex-1">
        <div className="p-6 pb-32">
          {!query ? (
            <div className="py-16 text-center">
              <Music className="w-16 h-16 mx-auto text-muted-foreground/30 mb-4" />
              <h2 className="text-xl font-semibold mb-2">Search for music</h2>
              <p className="text-muted-foreground">
                Find songs, artists, albums, and playlists
              </p>
            </div>
          ) : !hasResults ? (
            <div className="py-16 text-center">
              <Music className="w-16 h-16 mx-auto text-muted-foreground/30 mb-4" />
              <h2 className="text-xl font-semibold mb-2">No results found</h2>
              <p className="text-muted-foreground">
                Try different keywords or check your spelling
              </p>
            </div>
          ) : (
            <div className="space-y-10">
              {(filter === "all" || filter === "songs") &&
                filteredResults.songs.length > 0 && (
                  <section>
                    <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <Music className="w-5 h-5" />
                      Songs
                    </h2>
                    {filter === "all" ? (
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                        {filteredResults.songs.slice(0, 5).map((song) => (
                          <SongCard key={song.id} song={song} />
                        ))}
                      </div>
                    ) : (
                      <div className="space-y-1">
                        {filteredResults.songs.map((song, index) => (
                          <SongRow key={song.id} song={song} index={index} />
                        ))}
                      </div>
                    )}
                  </section>
                )}

              {(filter === "all" || filter === "albums") &&
                filteredResults.albums.length > 0 && (
                  <section>
                    <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <Disc3 className="w-5 h-5" />
                      Albums
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                      {filteredResults.albums
                        .slice(0, filter === "all" ? 5 : undefined)
                        .map((album) => (
                          <div
                            key={album}
                            className="group bg-card rounded-lg p-3 hover-elevate transition-colors"
                            data-testid={`card-album-${album}`}
                          >
                            <div className="aspect-square relative mb-3 rounded-md overflow-hidden">
                              <div
                                className={cn(
                                  "w-full h-full bg-gradient-to-br flex items-center justify-center",
                                  generateGradient(album)
                                )}
                              >
                                <Disc3 className="w-12 h-12 text-white/80" />
                              </div>
                            </div>
                            <h3 className="font-semibold text-sm truncate">
                              {album}
                            </h3>
                            <p className="text-xs text-muted-foreground">Album</p>
                          </div>
                        ))}
                    </div>
                  </section>
                )}

              {(filter === "all" || filter === "artists") &&
                filteredResults.artists.length > 0 && (
                  <section>
                    <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <User2 className="w-5 h-5" />
                      Artists
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                      {filteredResults.artists
                        .slice(0, filter === "all" ? 5 : undefined)
                        .map((artist) => (
                          <div
                            key={artist}
                            className="group bg-card rounded-lg p-4 hover-elevate transition-colors text-center"
                            data-testid={`card-artist-${artist}`}
                          >
                            <div className="aspect-square relative mb-3 rounded-full overflow-hidden mx-auto w-32 h-32">
                              <div
                                className={cn(
                                  "w-full h-full bg-gradient-to-br flex items-center justify-center",
                                  generateGradient(artist)
                                )}
                              >
                                <User2 className="w-12 h-12 text-white/80" />
                              </div>
                            </div>
                            <h3 className="font-semibold text-sm truncate">
                              {artist}
                            </h3>
                            <p className="text-xs text-muted-foreground">Artist</p>
                          </div>
                        ))}
                    </div>
                  </section>
                )}

              {(filter === "all" || filter === "playlists") &&
                filteredResults.playlists.length > 0 && (
                  <section>
                    <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <ListMusic className="w-5 h-5" />
                      Playlists
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                      {filteredResults.playlists
                        .slice(0, filter === "all" ? 5 : undefined)
                        .map((playlist) => (
                          <div
                            key={playlist.id}
                            className="group bg-card rounded-lg p-3 hover-elevate transition-colors"
                            data-testid={`card-search-playlist-${playlist.id}`}
                          >
                            <div className="aspect-square relative mb-3 rounded-md overflow-hidden">
                              <div
                                className={cn(
                                  "w-full h-full bg-gradient-to-br flex items-center justify-center",
                                  generateGradient(playlist.name)
                                )}
                              >
                                <ListMusic className="w-12 h-12 text-white/80" />
                              </div>
                            </div>
                            <h3 className="font-semibold text-sm truncate">
                              {playlist.name}
                            </h3>
                            <p className="text-xs text-muted-foreground">
                              {playlist.songIds.length} songs
                            </p>
                          </div>
                        ))}
                    </div>
                  </section>
                )}
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
