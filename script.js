gsap.registerPlugin(ScrollTrigger);

const lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

gsap.utils.toArray('.reveal-up').forEach((element) => {
  gsap.from(element, { y: 70, opacity: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: element, start: 'top 82%' } });
});

gsap.utils.toArray('.image-reveal').forEach((wrap) => {
  const image = wrap.querySelector('img');
  gsap.fromTo(wrap, { clipPath: 'inset(18% 0 18% 0 round 32px)' }, { clipPath: 'inset(0% 0 0% 0 round 32px)', duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: wrap, start: 'top 80%' } });
  if (image) gsap.from(image, { scale: 1.18, duration: 1.4, ease: 'power3.out', scrollTrigger: { trigger: wrap, start: 'top 80%' } });
});

gsap.utils.toArray('.parallax').forEach((element) => {
  const speed = Number(element.dataset.speed || 0.12);
  gsap.to(element, { yPercent: speed * 100, ease: 'none', scrollTrigger: { trigger: element, scrub: true } });
});

const gallery = document.querySelector('.horizontal-gallery');
if (gallery) {
  gsap.to(gallery, { x: () => -(gallery.scrollWidth - window.innerWidth + 64), ease: 'none', scrollTrigger: { trigger: '#campus', start: 'top top', end: () => `+=${gallery.scrollWidth}`, scrub: 1, pin: true, invalidateOnRefresh: true } });
}

document.querySelectorAll('.magnetic').forEach((button) => {
  button.addEventListener('mousemove', (event) => {
    const rect = button.getBoundingClientRect();
    gsap.to(button, { x: (event.clientX - rect.left - rect.width / 2) * 0.22, y: (event.clientY - rect.top - rect.height / 2) * 0.22, duration: 0.35, ease: 'power3.out' });
  });
  button.addEventListener('mouseleave', () => gsap.to(button, { x: 0, y: 0, duration: 0.45, ease: 'elastic.out(1, .35)' }));
});

const cursor = document.querySelector('.cursor-dot');
if (cursor) {
  window.addEventListener('mousemove', (event) => gsap.to(cursor, { x: event.clientX - 8, y: event.clientY - 8, duration: 0.18, ease: 'power2.out' }));
}
