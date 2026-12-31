'use client';

import Lenis from 'lenis';
import { useEffect, useRef, type ReactNode } from 'react';
import { CALM, gsap, ScrollTrigger, SplitText } from './setup';

const WIDE = '(min-width: 900px)';

function revealTitles() {
  for (const title of gsap.utils.toArray<HTMLElement>('[data-title]')) {
    SplitText.create(title, {
      type: 'lines',
      mask: 'lines',
      linesClass: 'line',
      autoSplit: true,
      onSplit: ({ lines }) =>
        gsap.from(lines, {
          yPercent: 112,
          duration: 1.1,
          stagger: 0.09,
          ease: 'expo.out',
          scrollTrigger: { trigger: title, start: 'top 88%', once: true },
        }),
    });
  }
  for (const group of gsap.utils.toArray<HTMLElement>('[data-rise]')) {
    gsap.from(group.children, {
      y: 46,
      autoAlpha: 0,
      duration: 0.9,
      stagger: 0.08,
      ease: 'expo.out',
      scrollTrigger: { trigger: group, start: 'top 86%', once: true },
    });
  }
}

function countNumbers() {
  for (const number of gsap.utils.toArray<HTMLElement>('[data-count]')) {
    const goal = Number(number.dataset.count);
    const counter = { value: 0 };
    gsap.to(counter, {
      value: goal,
      duration: 1.8,
      ease: 'expo.out',
      onUpdate: () => (number.textContent = String(Math.round(counter.value))),
      scrollTrigger: { trigger: number, start: 'top 88%', once: true },
    });
  }
}

function openHero(wide: boolean) {
  const story = gsap.timeline({ scrollTrigger: { trigger: '[data-hero]', start: 'top top', end: 'bottom bottom', scrub: 0.6 } });
  story
    .to('[data-hero-text]', { yPercent: -60, autoAlpha: 0, duration: 0.3, ease: 'power1.in' }, 0)
    .to('[data-hero-face]', { scale: 0.86, yPercent: 8, autoAlpha: 0, duration: 0.34, ease: 'power1.in' }, 0)
    .fromTo(
      '[data-wall]',
      { rotateX: 58, rotateZ: -22, scale: wide ? 1.5 : 1.9, yPercent: 26, opacity: 0.1 },
      { rotateX: 26, rotateZ: -9, scale: wide ? 1.04 : 1.35, yPercent: 0, opacity: 1, duration: 0.8, ease: 'power2.out' },
      0,
    )
    .fromTo('[data-row="odd"]', { xPercent: -4 }, { xPercent: -26, duration: 1, ease: 'none' }, 0)
    .fromTo('[data-row="even"]', { xPercent: -28 }, { xPercent: -6, duration: 1, ease: 'none' }, 0)
    .fromTo('[data-hero-shade]', { opacity: 0 }, { opacity: 1, duration: 0.25 }, 0.45)
    .fromTo('[data-hero-claim] > *', { y: 90, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.26, stagger: 0.06, ease: 'power3.out' }, 0.5)
    .to({}, { duration: 0.12 });
}

function stackAds() {
  const ads = gsap.utils.toArray<HTMLElement>('[data-ad]');
  const measure = () => {
    for (const ad of ads) ad.style.setProperty('--stick', `${Math.min(0, innerHeight - ad.offsetHeight)}px`);
  };
  measure();
  ScrollTrigger.addEventListener('refreshInit', measure);
  ads.forEach((ad, index) => {
    const print = ad.querySelector('[data-ad-print]');
    gsap.fromTo(
      print,
      { rotateY: -24, rotateX: 7, xPercent: 16, scale: 0.92 },
      { rotateY: -7, rotateX: 2, xPercent: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: ad, start: 'top bottom', end: 'top top', scrub: 0.5 } },
    );
    const next = ads[index + 1];
    if (!next) return;
    gsap.to(ad.firstElementChild, {
      scale: 0.93,
      opacity: 0.35,
      ease: 'none',
      scrollTrigger: { trigger: next, start: 'top bottom', end: 'top top', scrub: true },
    });
  });
  return () => ScrollTrigger.removeEventListener('refreshInit', measure);
}

function slideStrip() {
  const strip = document.querySelector<HTMLElement>('[data-strip]');
  const track = strip?.querySelector<HTMLElement>('[data-track]');
  if (!strip || !track) return;
  strip.dataset.sliding = '';
  const distance = () => track.scrollWidth - strip.clientWidth;
  const slide = gsap.to(track, {
    x: () => -distance(),
    ease: 'none',
    scrollTrigger: { trigger: strip, start: 'top top', end: () => `+=${distance()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true },
  });
  for (const picture of track.querySelectorAll('[data-drift]')) {
    gsap.fromTo(picture, { xPercent: -5 }, { xPercent: 5, ease: 'none', scrollTrigger: { trigger: picture, containerAnimation: slide, start: 'left right', end: 'right left', scrub: true } });
  }
  return () => delete strip.dataset.sliding;
}

function runTimeline() {
  gsap.fromTo('[data-line]', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '[data-jobs]', start: 'top 65%', end: 'bottom 65%', scrub: 0.4 } });
  gsap.utils.toArray<HTMLElement>('[data-tools]').forEach((row, index) => {
    const [from, to] = index % 2 ? [-32, -4] : [-2, -30];
    gsap.fromTo(row, { xPercent: from }, { xPercent: to, ease: 'none', scrollTrigger: { trigger: row, start: 'top bottom', end: 'bottom top', scrub: 0.8 } });
  });
}

export function Motion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const media = gsap.matchMedia(scope);
    media.add({ any: 'all', wide: WIDE, calm: CALM, fine: '(pointer: fine)' }, ({ conditions }) => {
      const { wide, calm, fine } = conditions as Record<'wide' | 'calm' | 'fine', boolean>;
      if (calm) return;
      openHero(wide);
      revealTitles();
      countNumbers();
      runTimeline();
      const undo = wide ? [stackAds(), slideStrip()] : [];
      if (!fine) return () => undo.forEach((step) => step?.());

      const lenis = new Lenis({ autoRaf: false, anchors: true, lerp: 0.12 });
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      lenis.on('scroll', ScrollTrigger.update);
      return () => {
        undo.forEach((step) => step?.());
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    });
    void document.fonts.ready.then(() => ScrollTrigger.refresh());
    return () => media.revert();
  }, []);

  return <div ref={scope}>{children}</div>;
}
