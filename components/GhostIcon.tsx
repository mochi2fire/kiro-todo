'use client';

interface GhostIconProps {
  size?: number;
  className?: string;
  isHappy?: boolean;
}

export default function GhostIcon({ size = 40, className = '', isHappy = true }: GhostIconProps) {
  return (
    <div 
      className={`inline-block animate-float ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Ghost body */}
        <path
          d="M50 10C30 10 15 25 15 45V75L25 65L35 75L45 65L55 75L65 65L75 75L85 65V45C85 25 70 10 50 10Z"
          fill="url(#ghostGradient)"
          stroke="#93C5FD"
          strokeWidth="2"
        />
        
        {/* Eyes */}
        <circle cx="35" cy="35" r="4" fill="#4F46E5" />
        <circle cx="65" cy="35" r="4" fill="#4F46E5" />
        
        {/* Mouth */}
        {isHappy ? (
          <path
            d="M40 50C45 55 55 55 60 50"
            stroke="#4F46E5"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
        ) : (
          <circle cx="50" cy="50" r="2" fill="#4F46E5" />
        )}
        
        {/* Gradient definition */}
        <defs>
          <linearGradient id="ghostGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E6F3FF" />
            <stop offset="50%" stopColor="#F0E6FF" />
            <stop offset="100%" stopColor="#FFE6F3" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}