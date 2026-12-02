// Visual effects helpers

const COLORS = ['#00f0ff', '#ff2bd6', '#b6ff3b', '#8a2bff', '#ffe600'];
const randomColor = () => COLORS[Math.floor(Math.random() * COLORS.length)];

function spawn(styles) {
  const el = document.createElement('span');
  Object.assign(el.style, { position: 'fixed', pointerEvents: 'none', zIndex: 999 }, styles);
  document.body.appendChild(el);
  return el;
}

// Explodes a ring of glowing particles from (x, y)
export function burst(x, y, color = '#00f0ff', count = 36, power = 1) {
  for (let i = 0; i < count; i++) {
    const size = 4 + Math.random() * 7;
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
    const dist = (60 + Math.random() * 140) * power;
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist;
    const c = color === 'random' ? randomColor() : color;

    const p = spawn({
      left: `${x}px`,
      top: `${y}px`,
      width: `${size}px`,
      height: `${size}px`,
      borderRadius: Math.random() > 0.5 ? '50%' : '2px',
      background: c,
      boxShadow: `0 0 8px ${c}`,
    });

    p.animate(
      [
        { transform: 'translate(-50%, -50%) scale(1) rotate(0deg)', opacity: 1 },
        { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy + 60 * power}px)) scale(0) rotate(${Math.random() * 720}deg)`, opacity: 0 },
      ],
      { duration: 700 + Math.random() * 600, easing: 'cubic-bezier(0.1, 0.8, 0.3, 1)' }
    ).onfinish = () => p.remove();
  }

  // shockwave ring
  const c = color === 'random' ? randomColor() : color;
  const ring = spawn({
    left: `${x}px`,
    top: `${y}px`,
    width: '20px',
    height: '20px',
    border: `2px solid ${c}`,
    borderRadius: '50%',
    boxShadow: `0 0 20px ${c}`,
  });
  ring.animate(
    [
      { transform: 'translate(-50%, -50%) scale(1)', opacity: 1 },
      { transform: `translate(-50%, -50%) scale(${12 * power})`, opacity: 0 },
    ],
    { duration: 600, easing: 'ease-out' }
  ).onfinish = () => ring.remove();
}

// Firework: a rocket flies up from the bottom and explodes
export function firework() {
  const x = window.innerWidth * (0.1 + Math.random() * 0.8);
  const y = window.innerHeight * (0.1 + Math.random() * 0.4);
  const color = randomColor();

  const rocket = spawn({
    left: `${x}px`,
    top: `${window.innerHeight}px`,
    width: '4px',
    height: '18px',
    borderRadius: '2px',
    background: `linear-gradient(${color}, transparent)`,
    boxShadow: `0 0 12px ${color}`,
  });

  rocket.animate(
    [{ transform: 'translateY(0)' }, { transform: `translateY(${y - window.innerHeight}px)` }],
    { duration: 600, easing: 'cubic-bezier(0.2, 0.6, 0.4, 1)' }
  ).onfinish = () => {
    rocket.remove();
    burst(x, y, Math.random() > 0.5 ? color : 'random', 20, 1.6);
  };
}

// Confetti falling from the top of the screen
export function confetti(count = 12) {
  for (let i = 0; i < count; i++) {
    const c = randomColor();
    const x = Math.random() * window.innerWidth;
    const drift = (Math.random() - 0.5) * 300;
    const piece = spawn({
      left: `${x}px`,
      top: '-20px',
      width: `${6 + Math.random() * 6}px`,
      height: `${10 + Math.random() * 10}px`,
      background: c,
    });

    piece.animate(
      [
        { transform: 'translate(0, 0) rotate(0deg) rotateY(0deg)' },
        { transform: `translate(${drift}px, ${window.innerHeight + 40}px) rotate(${Math.random() * 1080}deg) rotateY(${Math.random() * 1080}deg)` },
      ],
      { duration: 2500 + Math.random() * 2500, easing: 'linear' }
    ).onfinish = () => piece.remove();
  }
}
