import { useEffect, useRef, useState } from 'react';
import { PHOTOS } from '../data/photos';

/* A photograph that comes out of a field of dots the first time it is seen. */
export default function Photo({ name, alt = '', className = '' }) {
  const box = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setSeen(true);
        io.disconnect();
      }
    }, { threshold: 0.2 });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);
  return (
    <figure ref={box} className={`photo ${seen ? 'seen' : ''} ${className}`}>
      <img src={PHOTOS[name].src} alt={alt} loading="lazy" style={{ objectPosition: PHOTOS[name].at }} />
      <span className="veil" aria-hidden="true" />
    </figure>
  );
}
