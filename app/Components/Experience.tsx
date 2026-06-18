type ExperienceItem = {
  title: string;
  subtitle: string;
  date: string;
  badge?: string;
};

const currentWork: ExperienceItem[] = [
  {
    title: 'Distributed Systems',
    subtitle:
      'Building distributed systems using Rust, Node.js, and PostgreSQL',
    date: 'Current',
    badge: 'DS',
  },
  {
    title: 'Real-Time Communication App',
    subtitle: 'Building a real-time communication application',
    date: 'Current',
    badge: 'RTC',
  },
];

const education: ExperienceItem[] = [
  {
    title: 'Gossner College Ranchi, Jharkhand',
    subtitle: '12th Grade',
    date: '2020 - 2022',
    badge: 'GC',
  },
  {
    title: 'Chandigarh University, Chandigarh',
    subtitle: 'Bachelor of Computer Applications (BCA)',
    date: '2025 - Present',
    badge: 'CU',
  },
  {
    title: 'Self Learning',
    subtitle:
      'TypeScript, Node.js, Rust, Python, and full-stack development, AI',
    date: 'Ongoing',
    badge: 'SL',
  },
];

function ExperienceCard({ items }: { items: ExperienceItem[] }) {
  return (
    <div className="rounded-3xl border border-(--border-color) bg-white/4 p-5 shadow-2xl backdrop-blur-md md:p-6">
      {items.map((item, index) => {
        const isLastItem = index === items.length - 1;

        return (
          <div
            key={item.title}
            className={`grid gap-4 py-5 md:grid-cols-[56px_1fr_auto] md:items-center ${
              isLastItem ? '' : 'border-b border-(--border-color)'
            }`}
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-(--border-color) bg-white/10 text-sm font-bold">
              {item.badge}
            </div>

            <div>
              <h3 className="text-xl font-semibold tracking-tight">
                {item.title}
              </h3>

              <p className="mt-1 max-w-xl text-base leading-7 opacity-70">
                {item.subtitle}
              </p>
            </div>

            <p className="text-sm font-semibold opacity-70 md:text-right">
              {item.date}
            </p>
          </div>
        );
      })}
    </div>
  );
}

function Experience() {
  return (
    <section className="w-full px-6 py-16 theme-color">
      <div className="mx-auto w-full max-w-3xl">
        <div className="mb-12">
          <h2 className="mb-5 text-3xl font-bold tracking-tight md:text-4xl">
            I&apos;m Currently Working
          </h2>

          <ExperienceCard items={currentWork} />
        </div>

        <div>
          <h2 className="mb-5 text-3xl font-bold tracking-tight md:text-4xl">
            Education
          </h2>

          <ExperienceCard items={education} />
        </div>
      </div>
    </section>
  );
}

export default Experience;
