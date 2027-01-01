import { useEffect, useRef, useState } from 'react';

/* RASMIQ in full width with moving pictures inside the letters.
   public/wordmark.svg holds the letter shapes, public/wordmark.mp4 the film. Replace the
   film with any 1600 x 406 clip. It loads only when the visitor is close to it. */
export default function Wordmark() {
  const box = useRef(null);
  const film = useRef(null);
  const [near, setNear] = useState(false);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData;
    if (still) setPaused(true);
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: '250px' });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    const v = film.current;
    if (near && !paused) {
      if (!v.src) v.src = '/wordmark.mp4';
      v.play().catch(() => setPaused(true)); // some phones block films in low power mode
    } else v.pause();
  }, [near, paused]);
  return (
    <div className="mark-box" ref={box}>
      <div className="mark" aria-hidden="true">
        <video ref={film} muted loop playsInline preload="none" poster="/wordmark.webp" />
        <i />
      </div>
      <button className="mark-stop" onClick={() => setPaused(!paused)}>{paused ? 'Play video' : 'Pause video'}</button>
    </div>
  );
}
