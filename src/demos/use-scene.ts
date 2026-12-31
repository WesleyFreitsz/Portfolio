import { useEffect, useRef } from 'react';
import { CALM, gsap, ScrollTrigger } from '../motion/setup';

export type Scene = (timeline: gsap.core.Timeline) => void;

export function useScene(build: Scene) {
  const stage = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia(CALM).matches) return;
    const context = gsap.context(() => {
      const timeline = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 2.4 });
      build(timeline);
      ScrollTrigger.create({
        trigger: stage.current,
        start: 'top 82%',
        end: 'bottom 8%',
        onToggle: ({ isActive }) => (isActive ? timeline.play() : timeline.pause()),
      });
    }, stage);
    return () => context.revert();
  }, [build]);
  return stage;
}
