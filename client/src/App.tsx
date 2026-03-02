import React from 'react';
import { Routes, Route } from 'react-router-dom';
import styled from 'styled-components';
import Home from './pages/Home';
import GameWorld from './pages/GameWorld';
import Project1 from './pages/Project1';
import Project2 from './pages/Project2';
import Project3 from './pages/Project3';
import Project4 from './pages/Project4';
import Project5 from './pages/Project5';
import Project6 from './pages/Project6';
import AboutMe from './pages/AboutMe';
import Certifications from './pages/Certifications';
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
            <Route path="/project5" element={<Project5 />} />
            <Route path="/project6" element={<Project6 />} />
            <Route path="/certifications" element={<Certifications />} />
            <Route path="/about" element={<AboutMe />} />
          </Routes>
        </Content>
      </AppContainer>
    </ThemeProvider>
  );
}

export default App;
