export type Github_Projects = {
  name: string;
  description: string;
  tech: string[];
  github_url: string;
};

export const github_Projects: Github_Projects[] = [
  {
    name: 'Lsearch CLI',
    description:
      'A Rust CLI tool that indexes text files, searches words, counts total indexed words, and reports common word statistics.',
    tech: ['Rust', 'Clap'],
    github_url: 'https://github.com/jimjoice2804/lsearch',
  },
  {
    name: 'Solana Wallet',
    description: 'A crypto wallet interface for managing Solana accounts, viewing balances, and handling wallet-based transactions with a clean user experience.',
    tech: ['TypeScript', 'Vite', 'web3.js', 'Tailwind CSS', 'Web Crypto API'],
    github_url: 'https://github.com/jimjoice2804/solana-wallet',
  },
  {
    name: 'URL Shortener',
    description: 'A URL shortening app that converts long links into compact, shareable URLs with simple redirection and link management.',
    tech: ['TypeScript', 'PostgreSQL', 'Vite', 'React'],
    github_url: 'https://github.com/jimjoice2804/URL-Shortner',
  },
  {
    name: 'Streaming App',
    description: 'A media streaming application for browsing, previewing, and watching video content through a modern, responsive interface.',
    tech: ['TypeScript', 'Next.js', 'Vercel'],
    github_url: 'https://github.com/jimjoice2804/streaming-app',
  },
];
