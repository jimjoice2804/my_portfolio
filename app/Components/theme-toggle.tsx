'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
type Theme = 'dark' | 'light';

const Theme_toggle = () => {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === 'undefined') {
      return 'dark';
    }

    return (localStorage.getItem('theme') as Theme | null) ?? 'dark';
  });

  useEffect(() => {
    document.documentElement.classList.toggle('light', theme === 'light');
    localStorage.setItem('theme', theme);
  }, [theme]);
  function toggleTheme() {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';

    setTheme(nextTheme);
    localStorage.setItem('theme', nextTheme);
    document.documentElement.classList.toggle('light', nextTheme === 'light');
  }

  const iconSrc =
    theme === 'dark'
      ? '/social_media_logos/light.svg'
      : '/social_media_logos/dark.svg';
  return (
    <div className="flex flex-wrap gap-3 items-center">
      <button
        type="button"
        onClick={toggleTheme}
        aria-label="Toggle theme"
        className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border  p-2 transition hover:scale-105 icon-border"
      >
        <Image
          src={iconSrc}
          alt=""
          width={50}
          height={50}
          className="h-5 w-5 dark-icon-fix icon-button"
        />
      </button>
    </div>
  );
};

export default Theme_toggle;
