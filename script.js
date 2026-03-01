const car = document.getElementById('scrollCar');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const heroHeight = window.innerHeight;
  const visible = scrollY > heroHeight * 0.5;
  const progress = Math.min(Math.max((scrollY - heroHeight * 0.5) / (maxScroll - heroHeight * 0.5), 0), 1);
  const topPosition = progress * (window.innerHeight - 120) + 60;

  car.style.top = topPosition + 'px';
  car.style.opacity = visible ? '1' : '0';
  car.style.transform = `rotate(90deg) scale(${0.4 + progress * 0.3})`;
}, { passive: true });
