// import github_Projects from '@/app/data/github_projects';

function About() {
  return (
    <div className="flex text-center justify-center ">
      <section className="w-full px-6 py-20 theme-color">
        {' '}
        <div className="mx-auto max-w-5xl">
          {' '}
          <div className="rounded-3xl border theme-color bg-white/4 p-6 shadow-2xl backdrop-blur-md md:p-10">
            {' '}
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.35em] text-zinc-500">
              {' '}
              About Me{' '}
            </p>{' '}
            <h2 className="mx-auto mb-6 max-w-3xl text-3xl font-light leading-tight tracking-tight md:text-5xl">
              {' '}
              A passionate developer who loves building, learning, and growing
              with technology.{' '}
            </h2>{' '}
            <div className="space-y-5 text-base leading-8  md:text-lg">
              {' '}
              <p>
                {' '}
                I am a developer with 3 years of experience, mainly working with
                TypeScript in the Node.js environment. Alongside that, I have
                also explored Rust and Python, building projects across
                different languages to strengthen the way I think, solve
                problems, and write better software.{' '}
              </p>{' '}
              <p>
                {' '}
                I am passionate about development and always eager to keep
                learning. I enjoy understanding how things work beneath the
                surface, improving my skills step by step, and challenging
                myself with new technologies and real-world projects.{' '}
              </p>{' '}
              <p>
                {' '}
                I consider myself a team-oriented developer who enjoys
                collaboration, communication, and working with others to build
                meaningful solutions. I am excited to work in an environment
                where I can contribute, learn from experienced people, and
                absorb as much knowledge as possible.{' '}
              </p>{' '}
              <p>
                {' '}
                Recently, I have also been using AI tools to enhance my coding
                journey. I use them as a learning and productivity companion to
                debug faster, explore ideas, understand concepts deeply, and
                improve the quality of the code I write.{' '}
              </p>{' '}
            </div>{' '}
            <div className="mt-8 flex flex-wrap gap-3">
              {' '}
              {[
                'TypeScript',
                'Node.js',
                'Rust',
                'Python',
                'Team Work',
                'AI Tools',
                'Problem Solving',
                'Continuous Learning',
              ].map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border theme-color bg-white/6 px-4 py-2 text-sm transition hover:bg-white/10"
                >
                  {' '}
                  {skill}{' '}
                </span>
              ))}{' '}
            </div>{' '}
          </div>{' '}
        </div>{' '}
      </section>
    </div>
  );
}

export default About;
