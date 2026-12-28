import { useEffect, useRef, useState } from 'react';

export default function Section({ children, className = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.01, rootMargin: '0px 0px 0px 0px' }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className={className}>
      <div
        ref={ref}
        className={`mx-auto max-w-[900px] px-6 lg:px-10 py-8 lg:py-10 transition-opacity duration-500 ease-out ${visible ? 'opacity-100' : 'opacity-0'}`}
      >
        {children}
      </div>
    </section>
  );
}