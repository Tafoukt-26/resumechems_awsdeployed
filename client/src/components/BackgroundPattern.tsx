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
  opacity: 0.08;
  overflow: hidden;
  
  /* Beautiful radial gradient pattern from Uiverse.io */
  --s: 30px;
  --c1: var(--color-primary-dark);
  --c2: var(--color-primary);
  --_g: radial-gradient(
    25% 25% at 25% 25%,
    var(--c1) 99%,
    rgba(0, 0, 0, 0) 101%
  );
  
  background: 
    var(--_g) var(--s) var(--s) / calc(2 * var(--s)) calc(2 * var(--s)),
    var(--_g) 0 0 / calc(2 * var(--s)) calc(2 * var(--s)),
    radial-gradient(50% 50%, var(--c2) 98%, rgba(0, 0, 0, 0)) 0 0 / var(--s) var(--s),
    repeating-conic-gradient(var(--c2) 0 50%, var(--c1) 0 100%) calc(0.5 * var(--s)) 0 / calc(2 * var(--s)) var(--s);

  @media (max-width: 768px) {
    height: 150px;
    opacity: 0.05;
    --s: 20px;
  }
  
  @media (max-width: 480px) {
    height: 120px;
    opacity: 0.03;
    --s: 15px;
  }
`;

const BackgroundPattern: React.FC = () => {
  return <PatternContainer />;
};

export default BackgroundPattern;