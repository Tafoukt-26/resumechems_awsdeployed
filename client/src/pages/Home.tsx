import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import cvFile from '../assets/files/cv_chems_ennajari.pdf';
import cvThumbnail from '../assets/images/cv_thumbnail.png';

const HomeContainer = styled.div`
  width: 100%;
`;

const Hero = styled.div`
  position: relative;
  padding: 60px 20px;
  margin-bottom: 60px;
  text-align: center;
  background-color: var(--color-secondary-light);
  border-radius: 10px;
  box-shadow: var(--shadow-soft);
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(to right, var(--color-primary-dark), var(--color-primary), var(--color-primary-light));
  }
  
  &::after {
    content: '';
    position: absolute;
    bottom: -50px;
    left: 0;
    width: 100%;
    height: 50px;
    background: radial-gradient(ellipse at top, rgba(138, 43, 226, 0.2), transparent 70%);
  }
`;

const Title = styled.h1`
  font-size: 3rem;
  margin-bottom: 20px;
  background: linear-gradient(to right, var(--color-primary-dark), var(--color-primary-light));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  font-weight: 700;
  letter-spacing: 1px;
  text-shadow: 0 2px 10px rgba(138, 43, 226, 0.2);
`;

const Subtitle = styled.p`
  font-size: 1.2rem;
  color: var(--color-text-light);
  margin: 0 auto 30px;
  max-width: 600px;
  line-height: 1.6;
  font-family: 'Georgia', serif;
`;

const ButtonContainer = styled.div`
  display: flex;
  gap: 20px;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 40px;
`;

const GameButton = styled(Link)`
  display: inline-block;
  background-color: var(--color-primary);
  color: var(--color-text);
  padding: 15px 30px;
  font-size: 1rem;
  border-radius: 4px;
  transition: all 0.3s;
  font-weight: bold;
  text-decoration: none;
  letter-spacing: 1px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3), 0 0 0 2px rgba(138, 43, 226, 0.2);
  
  &:hover {
    background-color: var(--color-primary-dark);
    text-decoration: none;
    transform: translateY(-3px);
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.4), 0 0 0 2px rgba(138, 43, 226, 0.3);
  }
`;

const AboutMeButton = styled(GameButton)`
  background-color: transparent;
  color: var(--color-primary-light);
  box-shadow: 0 0 0 2px var(--color-primary-light);
  
  &:hover {
    background-color: rgba(138, 43, 226, 0.1);
    color: var(--color-accent-light);
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.2), 0 0 0 2px var(--color-accent-light);
  }
`;

const SectionTitle = styled.h2`
  font-size: 2rem;
  color: var(--color-primary-light);
  margin-bottom: 30px;
  position: relative;
  padding-bottom: 15px;
  
  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 60px;
    height: 3px;
    background-color: var(--color-primary);
  }
`;

const BlogLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 50px;
  margin-top: 60px;
  
  @media (min-width: 992px) {
    grid-template-columns: 2fr 1fr;
  }
`;

const MainContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 40px;
`;

const Sidebar = styled.aside`
  display: flex;
  flex-direction: column;
  gap: 30px;
`;

const ProjectCard = styled.article`
  background-color: var(--color-card-bg);
  border-radius: 8px;
  overflow: hidden;
  transition: transform 0.3s, box-shadow 0.3s;
  box-shadow: var(--shadow-soft);
  border-left: 3px solid var(--color-primary);
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-glow);
  }
`;

const ProjectImage = styled.div`
  height: 220px;
  position: relative;
  overflow: hidden;
  background-color: var(--color-secondary);
  display: flex;
  align-items: center;
  justify-content: center;
`;

const ProjectOverlay = styled.div`
  position: absolute;
  inset: 0;
  opacity: 0.15;
  background-size: cover;
  background-position: center;
  transition: opacity 0.3s;
  
  ${ProjectCard}:hover & {
    opacity: 0.25;
  }
`;

const ProjectIcon = styled.div`
  font-size: 3rem;
  color: var(--color-primary);
  z-index: 1;
  transition: transform 0.3s;
  
  ${ProjectCard}:hover & {
    transform: scale(1.1);
  }
`;

const ProjectMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 10px;
  font-size: 0.9rem;
  color: var(--color-text-muted);
`;

const ProjectTag = styled.span`
  background-color: rgba(138, 43, 226, 0.1);
  color: var(--color-primary-light);
  padding: 3px 8px;
  border-radius: 4px;
  font-size: 0.8rem;
`;

const ProjectContent = styled.div`
  padding: 25px;
`;

const ProjectTitle = styled.h3`
  font-size: 1.6rem;
  margin-bottom: 15px;
  color: var(--color-accent-light);
  line-height: 1.3;
`;

const ProjectDescription = styled.p`
  color: var(--color-text-light);
  margin-bottom: 20px;
  line-height: 1.6;
`;

const ProjectLink = styled(Link)`
  color: var(--color-primary-light);
  font-weight: 500;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  transition: all 0.3s;
  
  &:hover {
    color: var(--color-accent-light);
    transform: translateX(5px);
  }
  
  &::after {
    content: '→';
    transition: transform 0.3s;
  }
  
  &:hover::after {
    transform: translateX(3px);
  }
`;

const SidebarCard = styled.div`
  background-color: var(--color-card-bg);
  border-radius: 8px;
  padding: 25px;
  box-shadow: var(--shadow-soft);
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 3px;
    background: linear-gradient(to right, var(--color-primary), var(--color-primary-light));
  }
`;

const SidebarTitle = styled.h3`
  color: var(--color-accent-light);
  font-size: 1.3rem;
  margin-bottom: 20px;
  text-align: center;
  letter-spacing: 0.5px;
  position: relative;
  
  &::after {
    content: '';
    display: block;
    width: 40px;
    height: 2px;
    background-color: var(--color-primary);
    margin: 12px auto 0;
  }
`;

const CVThumbnail = styled.div`
  border: 2px solid var(--color-border);
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s;
  aspect-ratio: 0.7;
  max-height: 350px;
  background-color: rgba(255, 255, 255, 0.03);
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-glow);
    border-color: var(--color-primary-light);
  }
  
  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    opacity: 0.9;
    transition: opacity 0.3s;
  }
  
  &:hover img {
    opacity: 1;
  }
  
  &::after {
    content: '↗';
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
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
  }
`;

const CVPreviewText = styled.div`
  text-align: center;
  margin-top: 15px;
  color: var(--color-text-light);
  font-size: 0.9rem;
`;

const ModalBackdrop = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(10, 10, 10, 0.9);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  padding: 20px;
  backdrop-filter: blur(5px);
`;

const ModalContent = styled.div`
  background-color: var(--color-card-bg);
  border-radius: 8px;
  max-width: 800px;
  width: 90%;
  height: 90%;
  position: relative;
  padding: 20px;
  border: 1px solid var(--color-border);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(138, 43, 226, 0.1);
`;

const CloseButton = styled.button`
  position: absolute;
  top: 15px;
  right: 15px;
  background-color: var(--color-primary);
  color: white;
  border: none;
  border-radius: 50%;
  width: 32px;
  height: 32px;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  transition: all 0.3s;
  z-index: 10;
  font-size: 18px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
  
  &:hover {
    background-color: var(--color-primary-light);
    transform: rotate(90deg);
  }
`;

const PDFEmbed = styled.iframe`
  width: 100%;
  height: 100%;
  border: none;
  background-color: #f5f5f5;
`;

const DownloadButton = styled.a`
  position: absolute;
  bottom: 20px;
  right: 20px;
  background-color: var(--color-primary);
  color: white;
  border: none;
  border-radius: 4px;
  padding: 10px 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  cursor: pointer;
  transition: all 0.3s;
  text-decoration: none;
  z-index: 10;
  font-weight: 500;
  
  &:hover {
    background-color: var(--color-primary-dark);
    transform: translateY(-2px);
    box-shadow: var(--shadow-glow);
  }
`;

const Home = () => {
  const [showCVModal, setShowCVModal] = useState(false);

  return (
    <HomeContainer>
      <Hero>
        <Title>Welcome to My Portfolio</Title>
        <Subtitle>Explore my projects and learn about my skills and achievements</Subtitle>
        <ButtonContainer>
          <GameButton to="/game">Play Interactive Game</GameButton>
          <AboutMeButton to="/about">About Me</AboutMeButton>
        </ButtonContainer>
      </Hero>
      
      <SectionTitle>Featured Projects</SectionTitle>
      
      <BlogLayout>
        <MainContent>
          <ProjectCard>
            <ProjectImage>
              <ProjectOverlay style={{ backgroundImage: `url('https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')` }} />
              <ProjectIcon>
                <i className="fab fa-discord"></i>
              </ProjectIcon>
            </ProjectImage>
            <ProjectContent>
              <ProjectMeta>
                <ProjectTag>Discord</ProjectTag>
                <ProjectTag>Machine Learning</ProjectTag>
                <ProjectTag>API Integration</ProjectTag>
              </ProjectMeta>
              <ProjectTitle>Discord Bot Using LLM API</ProjectTitle>
              <ProjectDescription>
                A powerful Discord bot that leverages GPT-3.5/GPT-4 API to provide natural language processing capabilities. 
                Features include image generation, mathematical reasoning, and optical character recognition (OCR) for a 
                comprehensive AI assistant experience.
              </ProjectDescription>
              <ProjectLink to="/project1">View Project Details</ProjectLink>
            </ProjectContent>
          </ProjectCard>
          
          <ProjectCard>
            <ProjectImage>
              <ProjectOverlay style={{ backgroundImage: `url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')` }} />
              <ProjectIcon>
                <i className="fas fa-users"></i>
              </ProjectIcon>
            </ProjectImage>
            <ProjectContent>
              <ProjectMeta>
                <ProjectTag>Social Media</ProjectTag>
                <ProjectTag>Education</ProjectTag>
                <ProjectTag>AI Tools</ProjectTag>
              </ProjectMeta>
              <ProjectTitle>Zone AI – Social Media for Students</ProjectTitle>
              <ProjectDescription>
                A specialized social media platform designed specifically for students. Zone AI integrates powerful AI tools 
                to assist with studying, research, and collaboration. Features include smart content recommendations, 
                automated study guides, and AI-powered learning assistants.
              </ProjectDescription>
              <ProjectLink to="/project2">View Project Details</ProjectLink>
            </ProjectContent>
          </ProjectCard>
        </MainContent>
        
        <Sidebar>
          <SidebarCard>
            <SidebarTitle>My Curriculum Vitae</SidebarTitle>
            <CVThumbnail onClick={() => setShowCVModal(true)}>
              <img src={cvThumbnail} alt="CV Preview" />
            </CVThumbnail>
            <CVPreviewText>Click to view my full resume</CVPreviewText>
          </SidebarCard>
          
          <SidebarCard>
            <SidebarTitle>Professional Skills</SidebarTitle>
            <div style={{ 
              display: 'flex', 
              flexWrap: 'wrap', 
              gap: '8px', 
              marginTop: '10px' 
            }}>
              <ProjectTag>React.js</ProjectTag>
              <ProjectTag>TypeScript</ProjectTag>
              <ProjectTag>Node.js</ProjectTag>
              <ProjectTag>Python</ProjectTag>
              <ProjectTag>UI/UX Design</ProjectTag>
              <ProjectTag>API Development</ProjectTag>
              <ProjectTag>Machine Learning</ProjectTag>
              <ProjectTag>Game Development</ProjectTag>
            </div>
          </SidebarCard>
        </Sidebar>
      </BlogLayout>
      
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
