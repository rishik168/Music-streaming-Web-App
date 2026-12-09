import { useState } from "react";
import { ListMusic, Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { cn, generateGradient } from "@/lib/utils";

interface PlaylistDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (name: string, description: string) => Promise<void>;
  title?: string;
  initialName?: string;
  initialDescription?: string;
}

export function PlaylistDialog({
  open,
  onOpenChange,
  onSubmit,
  title = "Create Playlist",
  initialName = "",
  initialDescription = "",
}: PlaylistDialogProps) {
  const [name, setName] = useState(initialName);
  const [description, setDescription] = useState(initialDescription);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setIsLoading(true);
    try {
      await onSubmit(name.trim(), description.trim());
      setName("");
      setDescription("");
      onOpenChange(false);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            <DialogDescription>
              Give your playlist a name and optional description.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="flex items-center gap-4">
              <div
                className={cn(
                  "w-20 h-20 rounded-lg flex items-center justify-center bg-gradient-to-br flex-shrink-0",
                  generateGradient(name || "playlist")
                )}
              >
                <ListMusic className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1 space-y-3">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="My Playlist"
                    required
                    data-testid="input-playlist-name"
                  />
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description (optional)</Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Add a description..."
                className="resize-none"
                rows={3}
                data-testid="input-playlist-description"
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              data-testid="button-cancel-playlist"
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading || !name.trim()} data-testid="button-submit-playlist">
              {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              {title.includes("Create") ? "Create" : "Save"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
