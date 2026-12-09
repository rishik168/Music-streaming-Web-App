import { Home, Search, Library, ListMusic, Plus, Music } from "lucide-react";
import { Link, useLocation } from "wouter";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn, generateGradient } from "@/lib/utils";
import type { Playlist } from "@shared/schema";

const mainNavItems = [
  { title: "Home", url: "/", icon: Home },
  { title: "Search", url: "/search", icon: Search },
  { title: "Library", url: "/library", icon: Library },
];

interface AppSidebarProps {
  playlists: Playlist[];
  onCreatePlaylist: () => void;
}

export function AppSidebar({ playlists, onCreatePlaylist }: AppSidebarProps) {
  const [location] = useLocation();

  return (
    <Sidebar className="border-r border-sidebar-border">
      <SidebarHeader className="p-4">
        <Link href="/">
          <div className="flex items-center gap-3 cursor-pointer" data-testid="link-home-logo">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-purple-400 flex items-center justify-center">
              <Music className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-sidebar-foreground">Melodify</span>
          </div>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainNavItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    className={cn(
                      "w-full",
                      location === item.url && "bg-sidebar-accent text-sidebar-accent-foreground"
                    )}
                  >
                    <Link href={item.url} data-testid={`link-nav-${item.title.toLowerCase()}`}>
                      <item.icon className="w-5 h-5" />
                      <span className="font-medium">{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup className="flex-1">
          <div className="flex items-center justify-between px-4 py-2">
            <SidebarGroupLabel className="text-xs uppercase tracking-wider text-muted-foreground m-0 p-0">
              Your Playlists
            </SidebarGroupLabel>
            <Button
              size="icon"
              variant="ghost"
              onClick={onCreatePlaylist}
              className="h-7 w-7"
              data-testid="button-create-playlist"
            >
              <Plus className="w-4 h-4" />
            </Button>
          </div>
          <SidebarGroupContent className="flex-1">
            <ScrollArea className="h-[calc(100vh-380px)]">
              <SidebarMenu>
                {playlists.length === 0 ? (
                  <div className="px-4 py-8 text-center">
                    <ListMusic className="w-10 h-10 mx-auto text-muted-foreground/50 mb-3" />
                    <p className="text-sm text-muted-foreground">No playlists yet</p>
                    <p className="text-xs text-muted-foreground/70 mt-1">
                      Create your first playlist
                    </p>
                  </div>
                ) : (
                  playlists.map((playlist) => (
                    <SidebarMenuItem key={playlist.id}>
                      <SidebarMenuButton
                        asChild
                        className={cn(
                          "w-full",
                          location === `/playlist/${playlist.id}` &&
                            "bg-sidebar-accent text-sidebar-accent-foreground"
                        )}
                      >
                        <Link
                          href={`/playlist/${playlist.id}`}
                          data-testid={`link-playlist-${playlist.id}`}
                        >
                          <div
                            className={cn(
                              "w-8 h-8 rounded-md flex items-center justify-center bg-gradient-to-br flex-shrink-0",
                              generateGradient(playlist.name)
                            )}
                          >
                            <ListMusic className="w-4 h-4 text-white" />
                          </div>
                          <span className="truncate font-medium">{playlist.name}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))
                )}
              </SidebarMenu>
            </ScrollArea>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-sidebar-border">
        <div className="text-xs text-muted-foreground text-center">
          Melodify Music Player
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
