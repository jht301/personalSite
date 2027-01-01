import SectionFrame, { SubHeading, PixelList, Panel } from '../SectionFrame';
import { CARTRIDGES } from '@/data/cartridges';

const cart = CARTRIDGES.find((c) => c.id === 'jakkal');

const SHOTS = [
  { src: '/jakkal/landing.png', alt: 'Jakkal landing page' },
  { src: '/jakkal/assistant.png', alt: 'Jakkal AI assistant' },
  { src: '/jakkal/gameplay.png', alt: 'Jakkal gameplay' },
];

export default function JakkalContent() {
  return (
    <SectionFrame title="Jakkal Games" kicker="AI GAME CREATION · 2025–2026" icon={cart.icon} accent={cart.accent}>
      <p className="text-lg desk:text-xl font-bold text-(--accent) max-w-3xl">
        Jakkal was an exploration into AI-enabled game creation, where play itself is the act of creation.
      </p>

      <div className="grid gap-6 min-[1000px]:grid-cols-2">
        <Panel>
          <SubHeading>The Vision</SubHeading>
          <p>
            A sandbox-like experience that lowered the barrier between experiencing a dynamic world and shaping it. It was about bringing the joy of systems-level creativity to everyone.
          </p>
        </Panel>

        <Panel>
          <SubHeading>What I Built</SubHeading>
          <PixelList
            items={[
              'A multi-agent platform that turned a written prompt into a 3D game level',
              'Producer, programmer and artist agents working together in real time',
              'A second version in Three.js, with one companion agent assembling levels live',
            ]}
          />
        </Panel>
      </div>

      <div>
        <SubHeading>Screenshots</SubHeading>
        <div className="space-y-6">
          {SHOTS.map((shot) => (
            <img key={shot.src} src={shot.src} alt={shot.alt} loading="lazy" className="pixel-box block w-[calc(100%-6px)] mx-[3px]" />
          ))}
        </div>
      </div>
    </SectionFrame>
  );
}
