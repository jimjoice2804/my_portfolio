import type { IconType } from 'react-icons';
import * as SiIcons from 'react-icons/si';

type Tech = {
  name: string;
  icon: keyof typeof SiIcons;
};

const myTech: Tech[] = [
  { name: 'JavaScript', icon: 'SiJavascript' },
  { name: 'TypeScript', icon: 'SiTypescript' },
  { name: 'Rust', icon: 'SiRust' },
  { name: 'Python', icon: 'SiPython' },
  { name: 'Git', icon: 'SiGit' },
  { name: 'GitHub', icon: 'SiGithub' },
  { name: 'PostgreSQL', icon: 'SiPostgresql' },
  { name: 'MongoDB', icon: 'SiMongodb' },
  { name: 'Claude', icon: 'SiClaude' },
  { name: 'Gemini', icon: 'SiGooglegemini' },
  { name: 'ChatGPT', icon: 'SiOpenai' },
  { name: 'HTML', icon: 'SiHtml5' },
  { name: 'CSS', icon: 'SiCss' },
  { name: 'Tailwind CSS', icon: 'SiTailwindcss' },
  { name: 'Express', icon: 'SiExpress' },
  { name: 'Docker', icon: 'SiDocker' },
  { name: 'React', icon: 'SiReact' },
  { name: 'Next.js', icon: 'SiNextdotjs' },
  { name: 'Actix Web', icon: 'SiActix' },
  { name: 'Node.js', icon: 'SiNodedotjs' },
  { name: 'Vercel', icon: 'SiVercel' },
  { name: 'Supabase', icon: 'SiSupabase' },
  { name: 'Neon', icon: 'SiPostgresql' },
];

function TechCard({ tech }: { tech: Tech }) {
  const Icon = SiIcons[tech.icon] as IconType | undefined;

  return (
    <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-3 backdrop-blur-sm transition hover:bg-white/10">
      {Icon && <Icon className="h-7 w-7 shrink-0" />}

      <span className="whitespace-nowrap text-xl">{tech.name}</span>
    </div>
  );
}

function MyTech() {
  const middle = Math.ceil(myTech.length / 2);

  const top = myTech.slice(0, middle);
  const bottom = myTech.slice(middle);

  return (
    <section className="w-full px-6 py-16">
      <div className="mx-auto w-full max-w-215">
        <h2 className="mb-8 text-center text-5xl font-semibold tracking-tight">
          My Tech-Stack
        </h2>

        <div className="tech-marquee-window overflow-hidden py-2">
          <div className="tech-row-hover">
            <div className="tech-row-left flex w-max cursor-pointer gap-8">
              {[...top, ...top].map((tech, index) => (
                <TechCard key={`${tech.name}-${index}`} tech={tech} />
              ))}
            </div>
          </div>

          <div className="tech-row-hover mt-5">
            <div className="tech-row-right flex w-max cursor-pointer gap-8">
              {[...bottom, ...bottom].map((tech, index) => (
                <TechCard key={`${tech.name}-${index}`} tech={tech} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default MyTech;
