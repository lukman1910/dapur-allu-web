import React from 'react';
import { useInView } from 'react-intersection-observer';

interface ScrollAnimatorProps {
  children: React.ReactNode;
}

const ScrollAnimator: React.FC<ScrollAnimatorProps> = ({ children }) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <div
      ref={ref}
      className={`transition-opacity duration-1000 ${inView ? 'opacity-100' : 'opacity-0'}`}
      style={{ transform: inView ? 'none' : 'translateY(20px)' }}
    >
      {children}
    </div>
  );
};

export default ScrollAnimator;
