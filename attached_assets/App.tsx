import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import styled from 'styled-components';
import Home from './pages/Home';
import GameWorld from './pages/GameWorld';
import Project1 from './pages/Project1';
import Project2 from './pages/Project2';
import Header from './components/Header';
import GlobalStyle from './styles/GlobalStyle';

const AppContainer = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background-color: #121212;
  color: #f5f5f5;
`;

const Content = styled.main`
  flex: 1;
  padding: 20px;
`;

function App() {
  return (
    <Router>
      <GlobalStyle />
      <AppContainer>
        <Header />
        <Content>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/game" element={<GameWorld />} />
            <Route path="/project1" element={<Project1 />} />
            <Route path="/project2" element={<Project2 />} />
          </Routes>
        </Content>
      </AppContainer>
    </Router>
  );
}

export default App;
