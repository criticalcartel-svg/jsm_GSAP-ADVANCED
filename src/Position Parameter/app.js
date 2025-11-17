import { gsap } from 'gsap';

const tl = gsap.timeline();

tl.to('.box', { x: 300, duration: 1 }); // starts at 0s
tl.to('.circle', { y: 300, duration: 1 }, '<'); // starts at 2s
