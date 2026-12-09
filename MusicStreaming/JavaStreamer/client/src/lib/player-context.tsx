import { createContext, useContext, useState, useCallback, useRef, useEffect, type ReactNode } from "react";
import type { Song, QueueItem, PlayerState } from "@shared/schema";

interface PlayerContextType extends PlayerState {
  playSong: (song: Song) => void;
  pauseSong: () => void;
  resumeSong: () => void;
  togglePlay: () => void;
  nextSong: () => void;
  previousSong: () => void;
  setVolume: (volume: number) => void;
  seekTo: (time: number) => void;
  toggleShuffle: () => void;
  toggleRepeat: () => void;
  addToQueue: (song: Song) => void;
  removeFromQueue: (id: string) => void;
  moveQueueItem: (id: string, direction: "up" | "down") => void;
  clearQueue: () => void;
  playPlaylist: (songs: Song[]) => void;
}

const PlayerContext = createContext<PlayerContextType | null>(null);

export function PlayerProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolumeState] = useState(0.7);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState<"none" | "one" | "all">("none");
  const [queue, setQueue] = useState<QueueItem[]>([]);

  const queueRef = useRef(queue);
  const shuffleRef = useRef(shuffle);
  const repeatRef = useRef(repeat);
  const currentSongRef = useRef(currentSong);

  useEffect(() => {
    queueRef.current = queue;
  }, [queue]);

  useEffect(() => {
    shuffleRef.current = shuffle;
  }, [shuffle]);

  useEffect(() => {
    repeatRef.current = repeat;
  }, [repeat]);

  useEffect(() => {
    currentSongRef.current = currentSong;
  }, [currentSong]);

  const playSongInternal = useCallback((song: Song) => {
    if (audioRef.current) {
      setProgress(0);
      setDuration(0);
      audioRef.current.src = song.audioUrl;
      audioRef.current.play().catch(() => {});
      setCurrentSong(song);
      setIsPlaying(true);
    }
  }, []);

  const advanceQueue = useCallback(() => {
    const currentQueue = queueRef.current;
    const currentRepeat = repeatRef.current;
    const currentShuffleState = shuffleRef.current;
    const song = currentSongRef.current;

    if (currentQueue.length === 0) {
      if (currentRepeat === "all" && song) {
        playSongInternal(song);
      } else {
        setIsPlaying(false);
      }
      return;
    }

    let nextIndex = 0;
    if (currentShuffleState) {
      nextIndex = Math.floor(Math.random() * currentQueue.length);
    }

    const nextItem = currentQueue[nextIndex];
    if (nextItem) {
      setQueue((prev) => prev.filter((_, i) => i !== nextIndex));
      playSongInternal(nextItem.song);
    }
  }, [playSongInternal]);

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.volume = volume;
    }

    const audio = audioRef.current;

    const handleTimeUpdate = () => {
      setProgress(audio.currentTime);
    };

    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
    };

    const handleEnded = () => {
      if (repeatRef.current === "one") {
        audio.currentTime = 0;
        audio.play().catch(() => {});
      } else {
        advanceQueue();
      }
    };

    const handlePlay = () => {
      setIsPlaying(true);
    };

    const handlePause = () => {
      setIsPlaying(false);
    };

    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);

    return () => {
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
    };
  }, [advanceQueue]);

  const playSong = useCallback((song: Song) => {
    playSongInternal(song);
  }, [playSongInternal]);

  const pauseSong = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
  }, []);

  const resumeSong = useCallback(() => {
    if (audioRef.current && currentSong) {
      audioRef.current.play().catch(() => {});
    }
  }, [currentSong]);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pauseSong();
    } else {
      resumeSong();
    }
  }, [isPlaying, pauseSong, resumeSong]);

  const nextSong = useCallback(() => {
    advanceQueue();
  }, [advanceQueue]);

  const previousSong = useCallback(() => {
    if (audioRef.current) {
      if (audioRef.current.currentTime > 3) {
        audioRef.current.currentTime = 0;
        setProgress(0);
      } else {
        audioRef.current.currentTime = 0;
        setProgress(0);
      }
    }
  }, []);

  const setVolume = useCallback((newVolume: number) => {
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
      setVolumeState(newVolume);
    }
  }, []);

  const seekTo = useCallback((time: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setProgress(time);
    }
  }, []);

  const toggleShuffle = useCallback(() => {
    setShuffle((prev) => !prev);
  }, []);

  const toggleRepeat = useCallback(() => {
    setRepeat((prev) => {
      if (prev === "none") return "all";
      if (prev === "all") return "one";
      return "none";
    });
  }, []);

  const addToQueue = useCallback((song: Song) => {
    setQueue((prev) => [
      ...prev,
      { id: `${song.id}-${Date.now()}`, song, position: prev.length },
    ]);
  }, []);

  const removeFromQueue = useCallback((id: string) => {
    setQueue((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const moveQueueItem = useCallback((id: string, direction: "up" | "down") => {
    setQueue((prev) => {
      const index = prev.findIndex((item) => item.id === id);
      if (index === -1) return prev;
      
      const newIndex = direction === "up" ? index - 1 : index + 1;
      if (newIndex < 0 || newIndex >= prev.length) return prev;
      
      const newQueue = [...prev];
      const [item] = newQueue.splice(index, 1);
      newQueue.splice(newIndex, 0, item);
      
      return newQueue.map((item, i) => ({ ...item, position: i }));
    });
  }, []);

  const clearQueue = useCallback(() => {
    setQueue([]);
  }, []);

  const playPlaylist = useCallback((songs: Song[]) => {
    if (songs.length === 0) return;
    
    const [first, ...rest] = songs;
    playSongInternal(first);
    setQueue(
      rest.map((song, index) => ({
        id: `${song.id}-${Date.now()}-${index}`,
        song,
        position: index,
      }))
    );
  }, [playSongInternal]);

  return (
    <PlayerContext.Provider
      value={{
        currentSong,
        isPlaying,
        volume,
        progress,
        duration,
        shuffle,
        repeat,
        queue,
        playSong,
        pauseSong,
        resumeSong,
        togglePlay,
        nextSong,
        previousSong,
        setVolume,
        seekTo,
        toggleShuffle,
        toggleRepeat,
        addToQueue,
        removeFromQueue,
        moveQueueItem,
        clearQueue,
        playPlaylist,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const context = useContext(PlayerContext);
  if (!context) {
    throw new Error("usePlayer must be used within a PlayerProvider");
  }
  return context;
}
