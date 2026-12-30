import React from 'react';
import { GOOGLE_PLAY_DOWNLOAD_URL } from '../config';

interface GooglePlayButtonProps {
  onPlaceholderClick: () => void;
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  sublabel?: string;
  className?: string;
}

export function GooglePlayIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M3.61 1.814L13.793 12 3.61 22.186a1.52 1.52 0 0 1-.61-1.22V3.034c0-.49.235-.935.61-1.22zm1.425-.89L16.57 7.59l-2.796 2.796L5.035.924zm11.535 15.486L5.035 23.076l8.739-8.74 2.796 2.074zm4.09-5.592a1.51 1.51 0 0 1 0 2.364l-2.81 1.622-2.77-2.77 2.77-2.77 2.81 1.554z" />
    </svg>
  );
}

export function GooglePlayButton({
  onPlaceholderClick,
  size = 'md',
  label = 'حمّل التطبيق من Google Play',
  sublabel,
  className = '',
}: GooglePlayButtonProps) {
  const isPlaceholder = GOOGLE_PLAY_DOWNLOAD_URL === '#DOWNLOAD_LINK';

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isPlaceholder) {
      e.preventDefault();
      onPlaceholderClick();
    }
  };

  const sizeStyles =
    size === 'sm'
      ? 'px-4 py-2 text-sm min-h-[42px]'
      : size === 'lg'
        ? 'px-7 py-3.5 text-base min-h-[54px]'
        : 'px-6 py-3 text-sm sm:text-base min-h-[48px]';

  return (
    <a
      href={GOOGLE_PLAY_DOWNLOAD_URL}
      target={isPlaceholder ? undefined : '_blank'}
      rel={isPlaceholder ? undefined : 'noopener noreferrer'}
      onClick={handleClick}
      className={`btn-royal-primary inline-flex items-center justify-center gap-3 rounded-xl font-display font-bold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA] ${sizeStyles} ${className}`}
    >
      <GooglePlayIcon className={size === 'sm' ? 'w-4 h-4 shrink-0' : 'w-5 h-5 shrink-0'} />
      {sublabel ? (
        <span className="flex flex-col items-start leading-tight text-right">
          <span className="text-[11px] font-medium text-white/85">{sublabel}</span>
          <span className="text-sm sm:text-base font-extrabold text-white">{label}</span>
        </span>
      ) : (
        <span>{label}</span>
      )}
    </a>
  );
}
