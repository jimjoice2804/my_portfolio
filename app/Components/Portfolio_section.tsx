'use client';
import { useState } from 'react';
import About from '@/app/Components/About';
import Experience from '@/app/Components/Experience';
// import Certificate from '@/app/Components/Certificate';
import Blogs from '@/app/Components/Blogs';

function Portfolio_section() {
  const sections = ['About', 'Experience', 'Blogs'] as const;
  type Section = (typeof sections)[number];
  const [activeState, setActiveState] = useState<Section>('About');
  return (
    <div className="flex  w-full flex-col items-center">
      <div className="flex gap-5">
        {sections.map((sec) => {
          const isActive = activeState === sec;
          return (
            <button
              key={sec}
              onClick={() => setActiveState(sec)}
              className={`rounded-full border px-4 py-2 transaction ${
                isActive ? 'section-tab-active' : 'section-tab'
              }`}
            >
              {sec}
            </button>
          );
        })}
      </div>
      <div className="w-full">{activeState == 'About' && <About />}</div>
      <div className="w-full">
        {activeState == 'Experience' && <Experience />}
      </div>
      {/* <div className='w-full'>{activeState == 'Certificate' && <Certificate />}</div> */}
      <div className="w-full">{activeState == 'Blogs' && <Blogs />}</div>
    </div>
  );
}

export default Portfolio_section;
