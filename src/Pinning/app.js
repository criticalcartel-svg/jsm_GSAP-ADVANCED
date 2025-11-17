import './styles.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';

gsap.registerPlugin(ScrollTrigger);

ScrollTrigger.create({
  trigger: '.pin-container',
  start: 'top center',
  end: 'bottom 80%',
  pin: '.circle',
  markers: true,
});
