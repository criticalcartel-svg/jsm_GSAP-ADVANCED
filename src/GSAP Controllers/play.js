import { gsap } from 'gsap';

const play = document.querySelector('.play-btn');
const pause = document.querySelector('.pause-btn');
const reverse = document.querySelector('.reverse-btn');
const restart = document.querySelector('.restart-btn');

const tl = gsap.timeline();

tl.set('.box', { opacity: 0, x: 0 });

tl.fromTo(
  '.box',
  {
    opacity: 0,
    duration: 1,
    scaleY: -1,
    ease: 'power1.in',
    repeat: -1,
  },
  {
    scaleY: 1,
    opacity: 1,
    duration: 1,
    ease: 'power1.out',
    repeat: -1,
    stagger: 0.1,
  }
);

play.addEventListener('click', () => {
  tl.play();
});
pause.addEventListener('click', () => {
  tl.pause();
});
reverse.addEventListener('click', () => {
  tl.reverse();
});
restart.addEventListener('click', () => {
  tl.restart();
});
