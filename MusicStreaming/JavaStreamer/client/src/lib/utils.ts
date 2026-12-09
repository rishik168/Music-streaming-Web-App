import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function generateGradient(seed: string): string {
  const colors = [
    "from-purple-600 to-blue-600",
    "from-pink-600 to-purple-600",
    "from-blue-600 to-cyan-600",
    "from-orange-600 to-red-600",
    "from-green-600 to-teal-600",
    "from-indigo-600 to-purple-600",
    "from-rose-600 to-pink-600",
    "from-amber-600 to-orange-600",
  ];
  
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = seed.charCodeAt(i) + ((hash << 5) - hash);
  }
  
  return colors[Math.abs(hash) % colors.length];
}
