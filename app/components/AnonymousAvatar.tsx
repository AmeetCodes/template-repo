import React, { useMemo } from 'react';

interface AnonAvatarProps {
  /** A unique identifier (e.g., a report hash/key) to seed the avatar generation. */
  seed: string;
  /** Size of the avatar (w-X h-X tailwind class). Defaults to 'w-10 h-10'. */
  sizeClass?: string;
}

// A simple deterministic color generation based on the seed hash
const generateColorAndInitials = (seed: string) => {
  // Use a simple hash to pick a color deterministically
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = seed.charCodeAt(i) + ((hash << 5) - hash);
  }

  // Pre-defined color palette for anonymity
  const colors = [
    'bg-red-400', 'bg-pink-400', 'bg-purple-400', 'bg-indigo-400',
    'bg-blue-400', 'bg-cyan-400', 'bg-teal-400', 'bg-green-400',
  ];
  const color = colors[hash % colors.length];

  // Generate initials: Use the first and last visible character if available, otherwise just 'A'
  const visibleChars = seed.replace(/[^a-zA-Z0-9]/g, '');
  const initials = visibleChars.length >= 2 
    ? (visibleChars[0] + visibleChars[visibleChars.length - 1]).toUpperCase()
    : 'A';

  return { color, initials };
};


/**
 * Generates a unique, anonymous avatar (colored circle with initials) based on a seed string.
 * This ensures the same reporter ID always looks the same, maintaining consistency without revealing identity.
 * @param {AnonAvatarProps} props - The component props.
 */
export default function AnonAvatar({ seed, sizeClass = 'w-10 h-10' }: AnonAvatarProps) {
  // Memoize the generation to ensure performance and prevent re-calculation on every render
  const { color, initials } = useMemo(() => generateColorAndInitials(seed), [seed]);

  return (
    <div 
      className={`flex items-center justify-center rounded-full ${sizeClass} ${color} text-white font-bold text-lg shadow-inner ring-2 ring-white ring-opacity-60`}
      title={`Anonymous Reporter ID: ${seed}`}
    >
      {initials}
    </div>
  );
}