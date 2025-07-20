import React from 'react';
import { Routes, Route } from 'react-router-dom';
import styled from 'styled-components';
import Home from './pages/Home';
import GameWorld from './pages/GameWorld';
import Project1 from './pages/Project1';
import Project2 from './pages/Project2';
import Project3 from './pages/Project3';
import Project4 from './pages/Project4';
import AboutMe from './pages/AboutMe';
import Header from './components/Header';
import GlobalStyle from './styles/GlobalStyle';
import { ThemeProvider } from './contexts/ThemeContext';

const AppContainer = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background-color: var(--color-background);
  color: var(--color-text);
  position: relative;
  overflow-x: hidden;
`;

const BackgroundDecoration = styled.div`
  position: fixed;
  left: 0;
  top: 0;
  width: 250px;
  height: 100vh;
  pointer-events: none;
  z-index: 0;
  opacity: 0.12;
  
  /* Beautiful radial gradient pattern from Uiverse.io */
  --s: 40px;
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
    width: 120px;
    opacity: 0.08;
    --s: 25px;
  }
  
  @media (max-width: 480px) {
    width: 80px;
    opacity: 0.05;
    --s: 20px;
  }
`;

const FloatingAccent = styled.div`
  position: fixed;
  left: 260px;
  top: 20%;
  width: 4px;
  height: 60%;
  pointer-events: none;
  z-index: 0;
  background: linear-gradient(180deg,
    transparent 0%,
    var(--color-primary) 20%,
    var(--color-primary-light) 50%,
    var(--color-primary) 80%,
    transparent 100%
  );
  opacity: 0.15;
  animation: float 8s ease-in-out infinite;

  &::before {
    content: '';
    position: absolute;
    top: 20%;
    left: -8px;
    width: 20px;
    height: 20px;
    background: var(--color-primary);
    border-radius: 50%;
    opacity: 0.6;
    animation: float 5s ease-in-out infinite reverse;
  }

  &::after {
    content: '';
    position: absolute;
    top: 60%;
    left: -6px;
    width: 16px;
    height: 16px;
    background: var(--color-primary-light);
    transform: rotate(45deg);
    opacity: 0.4;
    animation: float 6s ease-in-out infinite;
  }

  @media (max-width: 768px) {
    left: 130px;
    width: 2px;
    opacity: 0.1;
    
    &::before {
      width: 12px;
      height: 12px;
      left: -6px;
    }
    
    &::after {
      width: 10px;
      height: 10px;
      left: -4px;
    }
  }
  
  @media (max-width: 480px) {
    left: 85px;
    opacity: 0.08;
  }
`;

const Content = styled.main`
  flex: 1;
  padding: 30px 20px;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
  position: relative;
  z-index: 1;
  
  @media (min-width: 768px) {
    padding: 40px 30px;
    margin-left: 280px; /* Add left margin to account for decoration */
    max-width: 1000px; /* Reduce max-width to maintain balance */
  }
  
  @media (max-width: 768px) {
    margin-left: 0; /* No margin on mobile */
  }
`;

function App() {
  return (
    <ThemeProvider>
      <GlobalStyle />
      <AppContainer>
        <Header />
        <BackgroundDecoration />
        <FloatingAccent />
        <Content>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/game" element={<GameWorld />} />
            <Route path="/project1" element={<Project1 />} />
            <Route path="/project2" element={<Project2 />} />
            <Route path="/project3" element={<Project3 />} />
            <Route path="/project4" element={<Project4 />} />
            <Route path="/about" element={<AboutMe />} />
          </Routes>
        </Content>
      </AppContainer>
    </ThemeProvider>
  );
}

export default App;
