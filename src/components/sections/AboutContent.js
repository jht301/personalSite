import SectionFrame, { SubHeading, PixelList, Panel } from '../SectionFrame';
import { CARTRIDGES } from '@/data/cartridges';
import { EXPERIENCE, EDUCATION } from '@/data/experience';

const cart = CARTRIDGES.find((c) => c.id === 'about');

export default function AboutContent() {
  return (
    <SectionFrame title="About Jack" kicker="PLAYER 1" icon={cart.icon} accent={cart.accent}>
      <div className="max-w-3xl space-y-4">
        <p className="text-lg desk:text-xl font-bold text-(--accent)">
          Product-minded builder across games, startups, and digital experiences.
        </p>
        <p>
          I have a passion for blending systems and creativity. I believe digital interfaces should be memorable, tactile, and intentionally designed.
        </p>
      </div>

      <div className="grid gap-6 min-[1000px]:grid-cols-2">
        <Panel>
          <SubHeading>What I Do</SubHeading>
          <PixelList
            items={[
              'Product strategy & operations',
              'Creative technology',
              'Interactive website development',
              'Game-inspired product building',
            ]}
          />
        </Panel>

        <Panel>
          <SubHeading>Education</SubHeading>
          <p className="font-bold text-white">{EDUCATION.school}</p>
          <p>{EDUCATION.degree}</p>
          <p className="text-sm text-zinc-400 mt-1">{EDUCATION.dates}</p>
        </Panel>
      </div>

      <Panel>
        <SubHeading>Lately</SubHeading>
        <PixelList
          items={[
            'Building three browser games: a story RPG that teaches Japanese, a 3D action RPG and a grid-based battler',
            'Shipping small apps and data tools, from critic matching to job tracking',
            'Designing and launching websites',
          ]}
        />
      </Panel>

      <Panel>
        <SubHeading>Experience</SubHeading>
        <ol className="space-y-6">
          {EXPERIENCE.map((job) => (
            <li key={`${job.company}-${job.dates}`}>
              <div className="flex flex-col min-[1000px]:flex-row min-[1000px]:items-baseline min-[1000px]:justify-between gap-x-4">
                <h4 className="font-bold text-white">{job.role}</h4>
                <span className="text-sm text-zinc-400 shrink-0">{job.dates}</span>
              </div>
              <p className="font-semibold text-(--accent)">{job.company}</p>
              {job.points && (
                <div className="mt-2 text-sm desk:text-base">
                  <PixelList items={job.points} />
                </div>
              )}
            </li>
          ))}
        </ol>
      </Panel>

      <p className="text-sm italic text-zinc-300 border-l-4 border-(--accent) pl-4">
        &ldquo;Life&rsquo;s just a game. Once you&rsquo;ve realized that you can start winning&rdquo;
      </p>
    </SectionFrame>
  );
}
