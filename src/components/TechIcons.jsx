import React from 'react';

export function TechIcon({ name, className = 'w-8 h-8' }) {
  switch (name) {
    case 'html5':
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none">
          <path d="M8 5L11 39L24 43L37 39L40 5H8Z" fill="#E34F26" />
          <path d="M24 8V39.8L34.5 36.8L36.9 8H24Z" fill="#EF652A" />
          <path
            d="M15.5 14H32.5L32 18.5H19.9L20.3 23H31.6L30.6 33.8L24 35.7L17.4 33.8L17 28.5H21.2L21.5 31L24 31.7L26.5 31L26.9 27H16.6L15.5 14Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'css3':
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none">
          <path d="M8 5L11 39L24 43L37 39L40 5H8Z" fill="#1572B6" />
          <path d="M24 8V39.8L34.5 36.8L36.9 8H24Z" fill="#33A9DC" />
          <path
            d="M15.5 14H32.5L32.1 18.4H24L31.7 21.8L30.6 33.8L24 35.7L17.4 33.8L17 28.5H21.2L21.5 31L24 31.7L26.5 31L26.9 26.8H17L16.6 22.4H24.6L25 18.4H15.9L15.5 14Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none">
          <rect x="6" y="6" width="36" height="36" rx="5" fill="#F7DF1E" />
          <path
            d="M25.5 34.4C25.5 36.8 23.9 38.2 21.2 38.2C19.1 38.2 17.7 37.2 17 35.7L19.7 34.1C20.2 35 20.7 35.5 21.6 35.5C22.4 35.5 22.9 35.1 22.9 33.9V24.6H25.5V34.4ZM35.8 34.5C35.8 36.9 33.8 38.2 30.8 38.2C28.2 38.2 26.5 37 25.7 35.3L28.4 33.8C29 34.8 29.8 35.5 31.1 35.5C32.2 35.5 32.9 35 32.9 34.2C32.9 33.3 32.1 32.9 30.7 32.3L29.8 31.9C27.4 30.9 26.1 29.6 26.1 27.1C26.1 24.8 27.9 23.1 30.7 23.1C32.7 23.1 34.2 23.9 35 25.4L32.5 27C32 26.1 31.4 25.7 30.6 25.7C29.7 25.7 29.1 26.2 29.1 27C29.1 27.8 29.7 28.2 31.1 28.8L32 29.2C34.7 30.3 35.8 31.6 35.8 34.5Z"
            fill="#1F1A3D"
          />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none">
          <circle cx="24" cy="24" r="3.4" fill="#00D8FF" />
          <ellipse
            cx="24"
            cy="24"
            rx="17"
            ry="6.6"
            stroke="#00D8FF"
            strokeWidth="2.2"
          />
          <ellipse
            cx="24"
            cy="24"
            rx="17"
            ry="6.6"
            transform="rotate(60 24 24)"
            stroke="#00D8FF"
            strokeWidth="2.2"
          />
          <ellipse
            cx="24"
            cy="24"
            rx="17"
            ry="6.6"
            transform="rotate(120 24 24)"
            stroke="#00D8FF"
            strokeWidth="2.2"
          />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none">
          <path
            d="M23.8 6C15.8 6 16.3 9.5 16.3 9.5V13.3H24.1V14.6H13.3C13.3 14.6 8 14 8 22.1C8 30.2 12.6 29.9 12.6 29.9H15.5V26C15.5 26 15.3 21.4 20 21.4H27.7C27.7 21.4 32 21.5 32 17.2V10.1C32 10.1 32.6 6 23.8 6ZM19.5 8.4C20.3 8.4 21 9.1 21 9.9C21 10.7 20.3 11.4 19.5 11.4C18.7 11.4 18 10.7 18 9.9C18 9.1 18.7 8.4 19.5 8.4Z"
            fill="#3776AB"
          />
          <path
            d="M24.2 42C32.2 42 31.7 38.5 31.7 38.5V34.7H23.9V33.4H34.7C34.7 33.4 40 34 40 25.9C40 17.8 35.4 18.1 35.4 18.1H32.5V22C32.5 22 32.7 26.6 28 26.6H20.3C20.3 26.6 16 26.5 16 30.8V37.9C16 37.9 15.4 42 24.2 42ZM28.5 39.6C27.7 39.6 27 38.9 27 38.1C27 37.3 27.7 36.6 28.5 36.6C29.3 36.6 30 37.3 30 38.1C30 38.9 29.3 39.6 28.5 39.6Z"
            fill="#FFD43B"
          />
        </svg>
      );
    case 'django':
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none">
          <text
            x="24"
            y="33"
            textAnchor="middle"
            fill="#0C4B33"
            fontFamily="Georgia, serif"
            fontWeight="800"
            fontSize="29"
            letterSpacing="-1"
          >
            dj
          </text>
        </svg>
      );
    case 'drf':
      return (
        <svg viewBox="0 0 60 48" className={className} fill="none">
          <text
            x="30"
            y="31"
            textAnchor="middle"
            fill="#A30000"
            fontFamily="Poppins, sans-serif"
            fontWeight="800"
            fontSize="21"
            letterSpacing="0.5"
          >
            DRF
          </text>
        </svg>
      );
    case 'mysql':
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none">
          <path
            d="M36.5 32.5C34.2 31.8 32.6 30.2 31.8 27.9C30.8 25.1 30.5 21.8 28.3 19.6C25.9 17.2 22.1 16.5 18.8 14.9C16.7 13.9 15 12.1 14 9.9C13.6 9.1 13.1 8.8 12.5 9.2C11.9 9.6 11.7 10.6 12 11.6C12.7 13.8 14.3 15.7 16.3 17.1C15.2 17.8 14.2 18.7 13.4 19.8C11.3 22.6 10.6 26.2 10.9 29.7C11 30.6 11.9 30.8 12.4 30.1C13.9 28.1 15.4 26 17.6 24.7C19.6 23.5 22.2 23.4 24.3 24.4C26.7 25.5 28.4 27.8 29.7 30.1C31 32.3 33.1 34.1 35.7 34.4C36.8 34.5 37.5 33 36.5 32.5Z"
            fill="#00758F"
          />
          <circle cx="17.8" cy="14.2" r="1.4" fill="#F29111" />
          <path
            d="M11 36.5H37"
            stroke="#F29111"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none">
          <rect
            x="24"
            y="5.5"
            width="26"
            height="26"
            rx="3.5"
            transform="rotate(45 24 5.5)"
            fill="#F05032"
          />
          <circle cx="24" cy="17.5" r="2.7" fill="#FFFFFF" />
          <circle cx="24" cy="30.5" r="2.7" fill="#FFFFFF" />
          <circle cx="30.5" cy="24" r="2.7" fill="#FFFFFF" />
          <path
            d="M19.5 13L24 17.5V30.5M24 17.5L30.5 24"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M24 6C14.05 6 6 14.06 6 24.02C6 31.99 11.16 38.75 18.31 41.13C19.21 41.3 19.54 40.74 19.54 40.26C19.54 39.83 19.52 38.42 19.52 36.91C14.51 38 13.45 34.78 13.45 34.78C12.63 32.7 11.45 32.15 11.45 32.15C9.82 31.03 11.57 31.05 11.57 31.05C13.38 31.18 14.33 32.91 14.33 32.91C15.94 35.67 18.55 34.87 19.59 34.41C19.75 33.24 20.22 32.45 20.73 32C16.73 31.55 12.53 30 12.53 23.09C12.53 21.12 13.23 19.51 14.38 18.25C14.19 17.8 13.57 15.95 14.56 13.47C14.56 13.47 16.08 12.98 19.51 15.31C20.95 14.91 22.48 14.71 24 14.7C25.52 14.71 27.05 14.91 28.49 15.31C31.92 12.98 33.43 13.47 33.43 13.47C34.43 15.95 33.81 17.8 33.62 18.25C34.77 19.51 35.47 21.12 35.47 23.09C35.47 30.02 31.26 31.54 27.25 31.98C27.89 32.54 28.47 33.64 28.47 35.33C28.47 37.75 28.45 39.69 28.45 40.26C28.45 40.75 28.77 41.31 29.69 41.13C36.84 38.74 42 31.98 42 24.02C42 14.06 33.94 6 24 6Z"
            fill="#1F1A3D"
          />
        </svg>
      );
    case 'vscode':
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none">
          <path
            d="M34.6 7.4L40.5 10.3V37.7L34.6 40.6L17.9 25.4L10.9 30.8L7.5 29.1V18.9L10.9 17.2L17.9 22.6L34.6 7.4ZM34.5 14.3L22.5 24L34.5 33.7V14.3Z"
            fill="#007ACC"
          />
          <path d="M34.6 7.4L40.5 10.3V37.7L34.6 40.6V7.4Z" fill="#1F9CF0" />
        </svg>
      );
    default:
      return null;
  }
}

export function HandDrawnHeart({ className = 'w-8 h-8', filled = false }) {
  return (
    <svg viewBox="0 0 48 44" className={className} fill="none">
      <path
        d="M24 40C24 40 6 28.6 6 15.2C6 9.6 10.3 5.5 15.5 5.5C19 5.5 22 7.5 24 10.6C26 7.5 29 5.5 32.5 5.5C37.7 5.5 42 9.6 42 15.2C42 28.6 24 40 24 40Z"
        fill={filled ? '#5B21B6' : 'none'}
        stroke="#5B21B6"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SparkleStar({ className = 'w-5 h-5', color = '#7C3AED' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none">
      <path
        d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z"
        fill={color}
      />
    </svg>
  );
}

export function BotanicalSprig({ className = 'w-20 h-32' }) {
  return (
    <svg viewBox="0 0 110 180" className={className} fill="none">
      <path
        d="M84 172C72 128 54 78 24 18"
        stroke="#9F67FF"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M32 34C18 30 12 16 18 6C30 10 38 22 32 34Z"
        fill="#A855F7"
      />
      <path
        d="M46 60C28 58 14 45 14 32C28 32 42 44 46 60Z"
        fill="#8B5CF6"
      />
      <path
        d="M48 56C58 40 72 30 82 32C78 46 64 56 48 56Z"
        fill="#A855F7"
      />
      <path
        d="M60 92C40 92 22 79 18 64C35 64 52 76 60 92Z"
        fill="#7C3AED"
      />
      <path
        d="M62 88C75 72 90 62 102 64C96 80 80 90 62 88Z"
        fill="#9333EA"
      />
      <path
        d="M72 126C52 126 32 114 26 98C44 98 63 110 72 126Z"
        fill="#8B5CF6"
      />
      <path
        d="M74 122C86 106 100 96 108 98C103 114 88 124 74 122Z"
        fill="#A855F7"
      />
    </svg>
  );
}

export function BurstLines({ className = 'w-6 h-8' }) {
  return (
    <svg viewBox="0 0 28 36" className={className} fill="none">
      <path
        d="M4 10L16 4"
        stroke="#6D28D9"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M6 18L22 18"
        stroke="#6D28D9"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M4 26L16 32"
        stroke="#6D28D9"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function LinkedInSvg({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
    </svg>
  );
}

export function YouTubeSvg({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M21.58 7.19C21.35 6.33 20.67 5.65 19.81 5.42C18.25 5 12 5 12 5C12 5 5.75 5 4.19 5.42C3.33 5.65 2.65 6.33 2.42 7.19C2 8.75 2 12 2 12C2 12 2 15.25 2.42 16.81C2.65 17.67 3.33 18.35 4.19 18.58C5.75 19 12 19 12 19C12 19 18.25 19 19.81 18.58C20.67 18.35 21.35 17.67 21.58 16.81C22 15.25 22 12 22 12C22 12 22 8.75 21.58 7.19ZM10 15V9L15.2 12L10 15Z" />
    </svg>
  );
}

export function GitHubSvg({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M12 2A10 10 0 0 0 2 12C2 16.42 4.87 20.17 8.84 21.5C9.34 21.58 9.5 21.27 9.5 21C9.5 20.77 9.5 20.14 9.5 19.31C6.73 19.91 6.14 17.97 6.14 17.97C5.68 16.81 5.03 16.5 5.03 16.5C4.12 15.88 5.1 15.9 5.1 15.9C6.1 15.97 6.63 16.93 6.63 16.93C7.5 18.45 8.97 18 9.54 17.76C9.63 17.11 9.89 16.67 10.17 16.42C7.95 16.17 5.62 15.31 5.62 11.5C5.62 10.39 6 9.5 6.65 8.79C6.55 8.54 6.2 7.5 6.75 6.15C6.75 6.15 7.59 5.88 9.5 7.17C10.29 6.95 11.15 6.84 12 6.84C12.85 6.84 13.71 6.95 14.5 7.17C16.41 5.88 17.25 6.15 17.25 6.15C17.8 7.5 17.45 8.54 17.35 8.79C18 9.5 18.38 10.39 18.38 11.5C18.38 15.32 16.04 16.16 13.81 16.41C14.17 16.72 14.5 17.33 14.5 18.26C14.5 19.6 14.5 20.68 14.5 21C14.5 21.27 14.66 21.59 15.17 21.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
    </svg>
  );
}
