import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';

const HomeContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
`;

const Hero = styled.div`
  text-align: center;
  margin-bottom: 60px;
  padding: 40px;
  background-color: var(--color-secondary);
  border-radius: 10px;
  box-shadow: var(--shadow-soft);
`;

const Title = styled.h1`
  font-size: 2.8rem;
  margin-bottom: 20px;
  color: var(--color-primary);
  font-weight: 600;
  letter-spacing: 1px;
`;

const Subtitle = styled.p`
  font-size: 1.2rem;
  color: var(--color-text);
  margin-bottom: 30px;
`;

const GameButton = styled(Link)`
  display: inline-block;
  background-color: var(--color-primary);
  color: var(--color-accent);
  padding: 15px 30px;
  font-size: 1.2rem;
  border-radius: 4px;
  transition: all 0.3s;
  font-weight: bold;
  text-decoration: none;
  
  &:hover {
    background-color: var(--color-purple-dark);
    color: var(--color-peach);
    text-decoration: none;
    transform: translateY(-3px);
    box-shadow: var(--shadow-medium);
  }
`;

const ProjectsSection = styled.section`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 40px;
  margin-top: 60px;
`;

const ProjectCard = styled.div`
  background-color: var(--color-accent);
  border-radius: 8px;
  overflow: hidden;
  transition: transform 0.3s, box-shadow 0.3s;
  box-shadow: var(--shadow-soft);
  
  &:hover {
    transform: translateY(-10px);
    box-shadow: var(--shadow-medium);
  }
`;

const ProjectImage = styled.div`
  height: 200px;
  background-position: center;
  background-size: cover;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  background-color: var(--color-secondary);
`;

const ProjectOverlay = styled.div`
  position: absolute;
  inset: 0;
  opacity: 0.2;
  background-size: cover;
  background-position: center;
`;

const ProjectIcon = styled.i`
  font-size: 3rem;
  color: var(--color-primary);
  z-index: 1;
`;

const ProjectContent = styled.div`
  padding: 20px;
`;

const ProjectTitle = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 10px;
  color: var(--color-primary);
`;

const ProjectDescription = styled.p`
  color: var(--color-text);
  margin-bottom: 20px;
`;

const ProjectLink = styled(Link)`
  color: var(--color-primary);
  font-weight: bold;
  text-decoration: none;
  
  &:hover {
    text-decoration: underline;
    color: var(--color-primary-light);
  }
`;

const Home = () => {
  return (
    <HomeContainer>
      <Hero>
        <Title>Welcome to My Portfolio</Title>
        <Subtitle>Explore my projects through an interactive retro game experience</Subtitle>
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <GameButton to="/game">PLAY</GameButton>
          <GameButton to="/about" style={{ backgroundColor: 'var(--color-secondary)', color: 'var(--color-text)' }}>About Me</GameButton>
        </div>
      </Hero>
      
      <ProjectsSection>
        <ProjectCard>
          <ProjectImage style={{ backgroundColor: 'var(--color-purple-dark)' }}>
            <ProjectOverlay style={{ backgroundImage: `url('https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')` }} />
            <ProjectIcon className="fab fa-discord" />
          </ProjectImage>
          <ProjectContent>
            <ProjectTitle>Discord Bot Using LLM API</ProjectTitle>
            <ProjectDescription>
              A Discord bot leveraging GPT-3.5/GPT-4 API with image generation, math reasoning, and OCR capabilities.
            </ProjectDescription>
            <ProjectLink to="/project1">Learn more →</ProjectLink>
          </ProjectContent>
        </ProjectCard>
        
        <ProjectCard>
          <ProjectImage style={{ backgroundColor: 'var(--color-pink)' }}>
            <ProjectOverlay style={{ backgroundImage: `url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')` }} />
            <ProjectIcon className="fas fa-users" />
          </ProjectImage>
          <ProjectContent>
            <ProjectTitle>Zone AI – Social Media for Students</ProjectTitle>
            <ProjectDescription>
              A social media platform for students with integrated AI tools for study assistance.
            </ProjectDescription>
            <ProjectLink to="/project2">Learn more →</ProjectLink>
          </ProjectContent>
        </ProjectCard>
      </ProjectsSection>
    </HomeContainer>
  );
};

export default Home;
