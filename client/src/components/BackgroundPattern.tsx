import React from 'react';
import styled from 'styled-components';

const PatternContainer = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 200px;
  pointer-events: none;
  z-index: 0;
  opacity: 0.12;
  overflow: hidden;
  
  /* Enhanced purple gradient pattern with fade borders */
  --s: 30px;
  --c1: #8B5CF6;
  --c2: #A855F7;
  --c3: #9333EA;
  --_g: radial-gradient(
    25% 25% at 25% 25%,
    var(--c1) 99%,
    rgba(139, 92, 246, 0) 101%
  );
  
  background: 
    var(--_g) var(--s) var(--s) / calc(2 * var(--s)) calc(2 * var(--s)),
    var(--_g) 0 0 / calc(2 * var(--s)) calc(2 * var(--s)),
    radial-gradient(50% 50%, var(--c2) 98%, rgba(168, 85, 247, 0)) 0 0 / var(--s) var(--s),
    repeating-conic-gradient(var(--c2) 0 50%, var(--c3) 0 100%) calc(0.5 * var(--s)) 0 / calc(2 * var(--s)) var(--s);
  
  /* Fade effect on borders */
  mask: 
    linear-gradient(to right, transparent 0%, black 20%, black 80%, transparent 100%),
    linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%);
  mask-composite: intersect;
  -webkit-mask: 
    linear-gradient(to right, transparent 0%, black 20%, black 80%, transparent 100%),
    linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%);
  -webkit-mask-composite: source-in;

  @media (max-width: 768px) {
    height: 150px;
    opacity: 0.08;
    --s: 20px;
    
    mask: 
      linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%),
      linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%);
    mask-composite: intersect;
    -webkit-mask: 
      linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%),
      linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%);
    -webkit-mask-composite: source-in;
  }
  
  @media (max-width: 480px) {
    height: 120px;
    opacity: 0.06;
    --s: 15px;
    
    mask: 
      linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%),
      linear-gradient(to bottom, transparent 0%, black 5%, black 95%, transparent 100%);
    mask-composite: intersect;
    -webkit-mask: 
      linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%),
      linear-gradient(to bottom, transparent 0%, black 5%, black 95%, transparent 100%);
    -webkit-mask-composite: source-in;
  }
`;

const BackgroundPattern: React.FC = () => {
  return <PatternContainer />;
};

export default BackgroundPattern;