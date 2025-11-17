import gsap from 'gsap';

const play = document.querySelector('.play');
const pause = document.querySelector('.pause');
const reverse = document.querySelector('.reverse');
const restart = document.querySelector('.restart');

const tl = gsap.timeline();

tl.from('h1', {
  yPercent: 200,
  opacity: 0,
  duration: 1,
  ease: 'power1.inOut',
}).from(
  '.box',
  {
    y: -50,
    opacity: 0,
    stagger: 0.1,
    duration: 1,
    ease: 'power1.inOut',
  },
  '<0.5' // Start 0.5 seconds before the previous animation ends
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
