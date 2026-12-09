import { useState } from "react";
import { Switch, Route } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { MusicPlayer } from "@/components/music-player";
import { QueuePanel } from "@/components/queue-panel";
import { PlaylistDialog } from "@/components/playlist-dialog";
import { PlayerProvider } from "@/lib/player-context";
import { useToast } from "@/hooks/use-toast";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Search from "@/pages/search";
import Library from "@/pages/library";
import Playlist from "@/pages/playlist";
import type { Playlist as PlaylistType } from "@shared/schema";

function AppContent() {
  const [queueOpen, setQueueOpen] = useState(false);
  const [playlistDialogOpen, setPlaylistDialogOpen] = useState(false);
  const { toast } = useToast();

  const { data: playlists = [] } = useQuery<PlaylistType[]>({
    queryKey: ["/api/playlists"],
  });

  const createPlaylistMutation = useMutation({
    mutationFn: async ({ name, description }: { name: string; description: string }) => {
      const response = await apiRequest("POST", "/api/playlists", {
        name,
        description,
        songIds: [],
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/playlists"] });
      toast({
        title: "Playlist created",
        description: "Your new playlist is ready.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create playlist. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleCreatePlaylist = async (name: string, description: string) => {
    await createPlaylistMutation.mutateAsync({ name, description });
  };

  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "4rem",
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full bg-background">
        <AppSidebar
          playlists={playlists}
          onCreatePlaylist={() => setPlaylistDialogOpen(true)}
        />
        <div className="flex flex-col flex-1 min-w-0">
          <header className="flex items-center h-14 px-4 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <SidebarTrigger data-testid="button-sidebar-toggle" />
          </header>
          <main className={`flex-1 overflow-hidden ${queueOpen ? "mr-80" : ""}`}>
            <Switch>
              <Route path="/" component={Home} />
              <Route path="/search" component={Search} />
              <Route path="/library" component={Library} />
              <Route path="/playlist/:id" component={Playlist} />
              <Route component={NotFound} />
            </Switch>
          </main>
        </div>
        <QueuePanel open={queueOpen} onClose={() => setQueueOpen(false)} />
        <MusicPlayer
          queueOpen={queueOpen}
          onQueueClick={() => setQueueOpen(!queueOpen)}
        />
      </div>
      <PlaylistDialog
        open={playlistDialogOpen}
        onOpenChange={setPlaylistDialogOpen}
        onSubmit={handleCreatePlaylist}
      />
    </SidebarProvider>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <PlayerProvider>
          <Toaster />
          <AppContent />
        </PlayerProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
