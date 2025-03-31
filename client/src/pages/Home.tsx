import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import cvFile from '../assets/files/cv_chems_ennajari.pdf';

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
  font-family: 'Georgia', serif;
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

const AboutMeButton = styled(GameButton)`
  background-color: var(--color-peach);
  color: var(--color-purple-dark);
  
  &:hover {
    background-color: var(--color-accent);
    color: var(--color-primary);
  }
`;

const MainContent = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 40px;
  margin-top: 60px;
  
  @media (min-width: 992px) {
    grid-template-columns: 2fr 1fr;
  }
`;

const ProjectsSection = styled.section`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 40px;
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

const CVSection = styled.div`
  background-color: var(--color-secondary);
  border-radius: 8px;
  padding: 20px;
  box-shadow: var(--shadow-soft);
  position: relative;
`;

const CVTitle = styled.h3`
  color: var(--color-primary);
  font-size: 1.5rem;
  margin-bottom: 15px;
  text-align: center;
  font-family: 'Trebuchet MS', sans-serif;
  letter-spacing: 0.5px;
`;

const CVThumbnail = styled.div`
  border: 3px solid var(--color-primary);
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s;
  aspect-ratio: 0.7; /* Approximate aspect ratio for a standard resume */
  max-height: 400px;
  background-color: white;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-medium);
  }
  
  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
  
  &::after {
    content: '📄';
    position: absolute;
    bottom: 10px;
    right: 10px;
    background-color: var(--color-primary);
    color: white;
    border-radius: 50%;
    width: 30px;
    height: 30px;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 18px;
  }
`;

const CVPreviewText = styled.div`
  text-align: center;
  margin-top: 10px;
  color: var(--color-purple-dark);
  font-weight: bold;
  font-family: 'Georgia', serif;
`;

const ModalBackdrop = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.75);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  padding: 20px;
`;

const ModalContent = styled.div`
  background-color: white;
  border-radius: 8px;
  max-width: 800px;
  width: 90%;
  height: 90%;
  position: relative;
  padding: 20px;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 10px;
  right: 10px;
  background-color: var(--color-primary);
  color: white;
  border: none;
  border-radius: 50%;
  width: 30px;
  height: 30px;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  transition: background-color 0.3s;
  z-index: 10;
  
  &:hover {
    background-color: var(--color-purple-dark);
  }
`;

const PDFEmbed = styled.iframe`
  width: 100%;
  height: 100%;
  border: none;
`;

const DownloadButton = styled.a`
  position: absolute;
  bottom: 20px;
  right: 20px;
  background-color: var(--color-primary);
  color: white;
  border: none;
  border-radius: 4px;
  padding: 8px 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s;
  text-decoration: none;
  z-index: 10;
  
  &:hover {
    background-color: var(--color-purple-dark);
    transform: translateY(-2px);
    box-shadow: var(--shadow-soft);
  }
  
  i {
    margin-right: 8px;
  }
`;

const Home = () => {
  const [showCVModal, setShowCVModal] = useState(false);

  return (
    <HomeContainer>
      <Hero>
        <Title>Welcome to My Portfolio</Title>
        <Subtitle>Explore my projects through an interactive retro game experience</Subtitle>
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <GameButton to="/game">PLAY</GameButton>
          <AboutMeButton to="/about">About Me</AboutMeButton>
        </div>
      </Hero>
      
      <MainContent>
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
        
        <CVSection>
          <CVTitle>My Curriculum Vitae</CVTitle>
          <CVThumbnail onClick={() => setShowCVModal(true)}>
            <div style={{ padding: '15px', backgroundColor: 'white', width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div style={{ textAlign: 'center', marginBottom: '15px', fontFamily: 'Arial', fontWeight: 'bold', fontSize: '16px', color: 'var(--color-primary)' }}>
                CHEMS-EDDOHA ENNAJARI
              </div>
              <div style={{ fontSize: '12px', marginBottom: '10px', color: '#555' }}>
                Computer Science Student
              </div>
              <div style={{ fontSize: '12px', marginBottom: '10px', color: '#555' }}>
                University of Montreal
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', fontSize: '11px', color: '#666' }}>
                <div>• Python, C, Java, JavaScript</div>
                <div>• AI Research, Data Manipulation</div>
                <div>• Discord Bot Development</div>
                <div>• Social Media for Students</div>
              </div>
            </div>
          </CVThumbnail>
          <CVPreviewText>Click to view my full CV</CVPreviewText>
        </CVSection>
      </MainContent>
      
      {showCVModal && (
        <ModalBackdrop onClick={() => setShowCVModal(false)}>
          <ModalContent onClick={(e) => e.stopPropagation()}>
            <CloseButton onClick={() => setShowCVModal(false)}>×</CloseButton>
            <PDFEmbed src={cvFile} title="CV" />
            <DownloadButton href={cvFile} download="cv_chems_ennajari.pdf">
              <i className="fas fa-download"></i> Download CV
            </DownloadButton>
          </ModalContent>
        </ModalBackdrop>
      )}
    </HomeContainer>
  );
};

export default Home;
