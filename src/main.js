import { gsap } from 'gsap';

const replay = document.querySelector('.replay-btn');

const animation = () => {
  const tl = gsap.timeline();

  tl.set('.box', {
    opacity: 0,
    scale: 0.5,
    x: 0,
  });

  tl.set('.circle', {
    opacity: 0,
    scale: 0.5,
    x: 0,
  });

  tl.from('.box', { opacity: 1, scale: 1, x: 200 }).fromTo(
    '.circle',
    {
      scale: 0.8,
      duration: 1,
      ease: 'power1.inOut',
    },
    { opacity: 1, scale: 1, x: 200, duration: 1, ease: 'power1.inOut' }
  );
};

animation();

replay.addEventListener('click', () => {
  animation();
});
