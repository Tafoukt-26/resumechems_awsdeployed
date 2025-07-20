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
  width: 200px;
  height: 100vh;
  pointer-events: none;
  z-index: 0;
  opacity: 0.05;
  background: linear-gradient(180deg, 
    transparent 0%,
    var(--color-primary) 20%,
    var(--color-primary-light) 40%,
    var(--color-primary) 60%,
    var(--color-primary-dark) 80%,
    transparent 100%
  );
  
  &::before {
    content: '';
    position: absolute;
    left: 20px;
    top: 10%;
    width: 2px;
    height: 80%;
    background: linear-gradient(180deg,
      transparent 0%,
      var(--color-primary) 30%,
      var(--color-primary-light) 50%,
      var(--color-primary) 70%,
      transparent 100%
    );
    opacity: 0.3;
  }
  
  &::after {
    content: '';
    position: absolute;
    left: 40px;
    top: 15%;
    width: 60px;
    height: 60px;
    border: 2px solid var(--color-primary);
    border-radius: 50%;
    opacity: 0.2;
    animation: float 6s ease-in-out infinite;
  }

  @media (max-width: 768px) {
    width: 100px;
    opacity: 0.03;
    
    &::before {
      left: 10px;
    }
    
    &::after {
      left: 20px;
      width: 30px;
      height: 30px;
    }
  }
`;

const GeometricShapes = styled.div`
  position: fixed;
  left: 60px;
  top: 30%;
  width: 80px;
  height: 300px;
  pointer-events: none;
  z-index: 0;
  opacity: 0.08;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 20px;
    height: 20px;
    background: var(--color-primary);
    transform: rotate(45deg);
    animation: float 4s ease-in-out infinite;
  }

  &::after {
    content: '';
    position: absolute;
    top: 100px;
    left: 20px;
    width: 0;
    height: 0;
    border-left: 15px solid transparent;
    border-right: 15px solid transparent;
    border-bottom: 26px solid var(--color-primary-light);
    animation: float 5s ease-in-out infinite reverse;
  }

  @media (max-width: 768px) {
    left: 30px;
    width: 40px;
    height: 200px;
    opacity: 0.05;
    
    &::before {
      width: 12px;
      height: 12px;
    }
    
    &::after {
      border-left-width: 8px;
      border-right-width: 8px;
      border-bottom-width: 14px;
    }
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
    margin-left: 220px; /* Add left margin to account for decoration */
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
