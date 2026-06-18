'use client';
import Image from 'next/image';
import Theme_toggle from '@/app/Components/theme-toggle';
import Projects from '@/app/Components/Projects';
import { useEffect } from 'react';
import Portfolio_section from '@/app/Components/Portfolio_section';
import Footer from '@/app/Components/Footer';

export default function Page() {
  useEffect(() => {});
  const socials = [
    {
      name: 'Twitter',
      href: 'https://x.com/pebbels_init',
      icons: '/social_media_logos/twitter.svg',
    },
    {
      name: 'Github',
      href: 'https://github.com/jimjoice2804',
      icons: '/p_languages_assets/github.svg',
    },
    {
      name: 'Email',
      href: 'mailto:jimjoice28@gmail.com',
      icons: '/social_media_logos/mail.svg',
    },
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/in/jimmy-joice/',
      icons: '/social_media_logos/linkedIn.svg',
    },
  ];

  return (
    <div className="min-h-screen flex  items-center justify-center flex-col p-10">
      <main className="flex flex-col items-center text-center">
        <div className="">
          <Image
            src="/myPhoto.jpeg"
            alt="Jimmy joice's Photo"
            width={160}
            height={160}
            className="grayscale border-solid rounded-full"
          />
        </div>
        <div>
          <h1 className="font-bold text-4xl mt-4 mb-4">Jimmy Joice Kerketta</h1>
          <h1 className="font-medium text-2xl text-[#9ca3af] mb-4">
            Full-Stack Developer | Backend-Focused | TypeScript & Rust
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {/* social media listings and light and night mode button */}
          {socials.map((social) => (
            <div key={social.name}>
              <div>
                <a
                  href={social.href}
                  target="_blank"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border  p-2 transition hover:scale-105"
                >
                  <Image
                    src={social.icons}
                    width={20}
                    height={20}
                    alt=""
                    className="h-5 w-5 dark-icon-fix"
                  />
                </a>
              </div>
            </div>
          ))}
          <Theme_toggle />
        </div>
        <div className="underline underline-offset-1">
          {/* Address */}
          <h1 className="font-mono tracking-tighter leading-7 font-light text-2xl mt-4 mb-4">
            Jharkhand, India
          </h1>
        </div>
      </main>
      <div>
        <Portfolio_section />
        <Projects />
      </div>
      <div>
        <footer>
          <Footer />
        </footer>
      </div>
    </div>
  );
}
