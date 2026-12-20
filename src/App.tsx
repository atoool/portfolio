import { lazy, Suspense } from 'react';
import ClickSpark from '@/components/reactbits/ClickSpark';
import GradualBlur from '@/components/reactbits/GradualBlur';
import Nav from '@/components/Nav';
import Hero from '@/sections/Hero';
const Story = lazy(() => import('@/sections/Story'));
const Craft = lazy(() => import('@/sections/Craft'));
const Work = lazy(() => import('@/sections/Work'));
const UnderTheHood = lazy(() => import('@/sections/UnderTheHood'));
const Ask = lazy(() => import('@/sections/Ask'));
const Contact = lazy(() => import('@/sections/Contact'));
import { useCanHover, useReducedMotion } from '@/lib/hooks';

export default function App() {
  const reduced = useReducedMotion();
  const fine = useCanHover();
  return (
    <ClickSpark sparkColor="#FF8A5C" sparkCount={8} sparkRadius={22} disabled={reduced || !fine}>
      <a href="#story" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-paper focus:px-4 focus:py-2 focus:text-ink">Skip to the story</a>
      <Nav />
      <main>
        <Hero />
        <Suspense fallback={<div className="min-h-screen" />}>
          <Story />
          <Craft />
          <Work />
          <UnderTheHood />
          <Ask />
          <Contact />
        </Suspense>
      </main>
      <GradualBlur position="bottom" target="page" height="3rem" strength={1.2} />
    </ClickSpark>
  );
}
