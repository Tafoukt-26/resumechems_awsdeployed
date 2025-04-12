import React from 'react';
import { Routes, Route } from 'react-router-dom';
import styled from 'styled-components';
import Home from './pages/Home';
import GameWorld from './pages/GameWorld';
import Project1 from './pages/Project1';
import Project2 from './pages/Project2';
import AboutMe from './pages/AboutMe';
import Header from './components/Header';
import GlobalStyle from './styles/GlobalStyle';

const AppContainer = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background-color: var(--color-background);
  color: var(--color-text);
  position: relative;
  
  &::before {
    content: '';
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: 
      radial-gradient(circle at 10% 20%, rgba(138, 43, 226, 0.02) 0%, transparent 30%),
      radial-gradient(circle at 90% 80%, rgba(155, 89, 182, 0.02) 0%, transparent 30%);
    pointer-events: none;
    z-index: -1;
  }
`;

const Content = styled.main`
  flex: 1;
  padding: 30px 20px;
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
`;

function App() {
  return (
    <>
      <GlobalStyle />
      <AppContainer>
        <Header />
        <Content>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/game" element={<GameWorld />} />
            <Route path="/project1" element={<Project1 />} />
            <Route path="/project2" element={<Project2 />} />
            <Route path="/about" element={<AboutMe />} />
          </Routes>
        </Content>
      </AppContainer>
    </>
  );
}

export default App;
