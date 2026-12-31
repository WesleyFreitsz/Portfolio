import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

export const CALM = '(prefers-reduced-motion: reduce)';
export { gsap, ScrollTrigger, SplitText };
