import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import BackgroundPattern from '../components/BackgroundPattern';
import { useDeviceDetection } from '../hooks/useDeviceDetection';
import DeviceAwareComponent from '../components/DeviceAwareComponent';
import cvThumbnail from '../assets/images/cv_thumbnail.png';
import cvFileEn from '../assets/files/cv_chems_en.pdf';
import cvFileFr from '../assets/files/cv_chems_fr.pdf';

const HomeContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

// Blog-like hero section
const Hero = styled.div`
  position: relative;
  margin-bottom: 60px;
  padding: 40px 0;
  text-align: center;
  border-bottom: 1px solid var(--color-border);
  overflow: hidden;
  
  @media (min-width: 768px) {
    padding: 60px 0;
  }
`;

const Title = styled.h1`
  position: relative;
  z-index: 1;
  font-size: 3rem;
  margin-bottom: 20px;
  color: var(--color-heading);
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
  
  @media (min-width: 768px) {
    font-size: 3.5rem;
  }
`;

const Subtitle = styled.p`
  position: relative;
  z-index: 1;
  font-size: 1.2rem;
  color: var(--color-text-light);
  margin-bottom: 30px;
  max-width: 700px;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.6;
`;

const HeroButtons = styled.div`
  display: flex;
  gap: 20px;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 30px;
`;

const Button = styled(Link)`
  display: inline-block;
  background-color: var(--color-primary);
  color: var(--color-button-text);
  padding: 14px 30px;
  font-size: 1rem;
  border-radius: 30px;
  transition: all 0.3s;
  font-weight: 600;
  text-decoration: none;
  box-shadow: var(--shadow-soft);
  border: none;
  border-bottom: none;
  
  &:hover {
    background-color: var(--color-primary-dark);
    transform: translateY(-2px);
    box-shadow: var(--shadow-medium);
    text-decoration: none;
    border-bottom: none;
    color: var(--color-button-text);
  }
`;

const SecondaryButton = styled(Button)`
  background-color: var(--color-background);
  color: var(--color-primary-dark);
  border: 2px solid var(--color-primary);
  
  &:hover {
    background-color: var(--color-accent);
    color: var(--color-primary-dark);
    border-color: var(--color-primary-dark);
  }
`;

// Main content area
const MainContent = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 60px;
  
  @media (min-width: 992px) {
    grid-template-columns: 2fr 1fr;
    gap: 60px;
  }
`;

// Featured Articles Section (Projects)
const FeaturedSection = styled.section`
  margin-bottom: 60px;
`;

const SectionTitle = styled.h2`
  font-size: 1.8rem;
  margin-bottom: 30px;
  color: var(--color-heading);
  position: relative;
  padding-bottom: 12px;
  
  &:after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 60px;
    height: 3px;
    background-color: var(--color-primary);
  }
`;

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 15px;
  margin-top: 30px;
  max-width: 100%;
  
  @media (min-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
  }
  
  @media (min-width: 1200px) {
    grid-template-columns: repeat(5, 1fr);
    gap: 20px;
  }
`;

const ProjectCard = styled(Link)`
  width: 100%;
  max-width: 180px;
  aspect-ratio: 1;
  padding: 1rem;
  background-color: var(--color-card, white);
  border: 1px solid var(--color-border, #e5e7eb);
  border-radius: 0.5rem;
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
  text-decoration: none;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
    text-decoration: none;
  }
  
  @media (prefers-color-scheme: dark) {
    background-color: #1f2937;
    border-color: #374151;
  }
`;

const ProjectIcon = styled.div`
  width: 1.25rem;
  height: 1.25rem;
  color: #6b7280;
  margin-bottom: 0.5rem;
  flex-shrink: 0;
  text-align: center;
  
  i {
    font-size: 1.25rem;
  }
  
  @media (prefers-color-scheme: dark) {
    color: #9ca3af;
  }
`;

const ProjectTitle = styled.h5`
  margin-bottom: 0.25rem;
  font-size: 0.875rem;
  font-weight: 600;
  letter-spacing: -0.025em;
  color: var(--color-heading, #111827);
  line-height: 1.2;
  flex-shrink: 0;
  text-align: center;
  
  @media (prefers-color-scheme: dark) {
    color: white;
  }
`;

const ProjectDescription = styled.p`
  margin-bottom: 0.5rem;
  font-size: 0.6rem;
  font-weight: 400;
  color: #6b7280;
  line-height: 1.3;
  flex-grow: 1;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  text-align: center;
  
  @media (prefers-color-scheme: dark) {
    color: #9ca3af;
  }
`;

const ProjectLink = styled.div`
  display: inline-flex;
  font-weight: 500;
  font-size: 0.65rem;
  align-items: center;
  justify-content: center;
  color: #2563eb;
  transition: text-decoration 0.2s;
  flex-shrink: 0;
  text-align: center;
  
  &:hover {
    text-decoration: underline;
  }
  
  svg {
    width: 0.5rem;
    height: 0.5rem;
    margin-left: 0.25rem;
    margin-right: 0.25rem;
  }
`;

// Sidebar Components
const Sidebar = styled.aside`
`;

const SidebarWidget = styled.div`
  background-color: var(--color-card);
  border-radius: 12px;
  padding: 25px;
  margin-bottom: 40px;
  box-shadow: var(--shadow-card);
`;

const WidgetTitle = styled.h3`
  font-size: 1.2rem;
  margin-bottom: 20px;
  color: var(--color-heading);
  position: relative;
  padding-bottom: 10px;
  
  &:after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 40px;
    height: 2px;
    background-color: var(--color-primary);
  }
`;

const CVPreview = styled.div`
  border: 1px solid var(--color-border);
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s;
  background-color: white;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  box-shadow: var(--shadow-soft);
  padding: 8px;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-medium);
  }
  
  img {
    width: 100%;
    max-height: 400px;
    object-fit: contain;
    display: block;
  }
`;

const CVOverlay = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: rgba(29, 70, 143, 0.5);
  opacity: 0;
  transition: opacity 0.3s;
  
  &:hover {
    opacity: 1;
  }
  
  span {
    background-color: white;
    color: var(--color-primary-dark);
    padding: 8px 16px;
    border-radius: 20px;
    font-weight: 600;
    box-shadow: var(--shadow-soft);
    border: 1px solid var(--color-primary);
  }
`;

// Modal Components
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
  border-radius: 12px;
  max-width: 800px;
  width: 90%;
  height: 90%;
  position: relative;
  padding: 20px;
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
`;

const CloseButton = styled.button`
  position: absolute;
  top: 15px;
  right: 15px;
  background-color: white;
  color: var(--color-text);
  border: 1px solid var(--color-border);
  border-radius: 50%;
  width: 36px;
  height: 36px;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  transition: all 0.2s;
  z-index: 10;
  box-shadow: var(--shadow-soft);
  
  &:hover {
    background-color: var(--color-primary-light);
    color: var(--color-primary-dark);
    transform: rotate(90deg);
  }
`;

const CVContainer = styled.div`
  width: 100%;
  height: 100%;
  padding: 20px;
  overflow-y: auto;
  font-family: var(--font-sans);
  line-height: 1.6;
  color: var(--color-text);
`;

const CVHeader = styled.div`
  text-align: center;
  margin-bottom: 30px;
`;

const CVName = styled.h2`
  font-size: 2rem;
  color: var(--color-heading);
  margin-bottom: 12px;
  font-family: var(--font-heading);
`;

const CVContact = styled.div`
  margin-top: 15px;
  line-height: 1.5;
`;

const CVSection = styled.div`
  margin-bottom: 25px;
`;

const CVSectionTitle = styled.h3`
  font-size: 1.3rem;
  color: var(--color-primary-dark);
  margin-bottom: 12px;
  padding-bottom: 6px;
  border-bottom: 1px solid var(--color-border);
`;

const CVItem = styled.div`
  margin-bottom: 18px;
`;

const CVItemTitle = styled.div`
  font-weight: 600;
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  margin-bottom: 4px;
`;

const CVItemSubtitle = styled.div`
  font-style: italic;
  margin-bottom: 6px;
  color: var(--color-text-light);
`;

const CVList = styled.ul`
  list-style-type: disc;
  padding-left: 20px;
  margin-top: 6px;
  
  li {
    margin-bottom: 4px;
  }
`;

const DownloadButton = styled.a`
  position: absolute;
  bottom: 20px;
  right: 20px;
  background-color: var(--color-primary-dark);
  color: var(--color-button-text);
  border: none;
  border-radius: 20px;
  padding: 10px 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s;
  text-decoration: none;
  z-index: 10;
  font-weight: 600;
  box-shadow: var(--shadow-soft);
  
  &:hover {
    background-color: var(--color-primary);
    transform: translateY(-2px);
    box-shadow: var(--shadow-medium);
  }
  
  i {
    margin-right: 8px;
  }
`;

// PDF styles
const PDFContainer = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px;
  position: relative;
`;

const PDFFrame = styled.iframe`
  width: 100%;
  height: 100%;
  border: none;
  border-radius: 8px;
  overflow: hidden;
`;

const PDFLoader = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 200px;
  width: 100%;
  color: var(--color-text-light);
  
  i {
    font-size: 36px;
    margin-bottom: 15px;
    color: var(--color-primary);
  }
`;



const ToggleViewButton = styled.button`
  position: absolute;
  top: 15px;
  left: 15px;
  background-color: white;
  color: var(--color-text);
  border: 1px solid var(--color-border);
  border-radius: 20px;
  padding: 6px 12px;
  font-size: 0.85rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
  z-index: 10;
  font-weight: 500;
  box-shadow: var(--shadow-soft);
  
  &:hover {
    background-color: var(--color-primary-light);
    color: var(--color-primary-dark);
  }
  
  i {
    margin-right: 5px;
  }
`;

const LanguageToggleButton = styled.button`
  position: absolute;
  top: 15px;
  background-color: white;
  color: var(--color-text);
  border: 1px solid var(--color-border);
  border-radius: 20px;
  padding: 6px 12px;
  font-size: 0.85rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
  z-index: 10;
  font-weight: 500;
  box-shadow: var(--shadow-soft);
  
  &:hover {
    background-color: var(--color-primary-light);
    color: var(--color-primary-dark);
  }
  
  &.active {
    background-color: var(--color-primary);
    color: white;
  }
`;

const Home = () => {
  const [showCVModal, setShowCVModal] = useState(false);
  const [isPdfLoading, setIsPdfLoading] = useState(true);

  const [language, setLanguage] = useState<'en' | 'fr'>('en');
  
  // Device detection
  const deviceInfo = useDeviceDetection();

  // Reset states when modal opens
  useEffect(() => {
    if (showCVModal) {
      setIsPdfLoading(true);
    }
  }, [showCVModal]);

  function toggleLanguage() {
    setLanguage(prevLang => prevLang === 'en' ? 'fr' : 'en');
  }

  // Get the appropriate CV file based on language
  const currentCvFile = language === 'en' ? cvFileEn : cvFileFr;

  return (
    <HomeContainer>
      <Hero>
        <BackgroundPattern />
        <Title>Welcome to My Digital Portfolio</Title>
        <HeroButtons>
          <Button to="/game">
            <i className="fas fa-gamepad" style={{ marginRight: '8px' }}></i> Play Interactive Game
          </Button>
          <SecondaryButton to="/about">About Me</SecondaryButton>
        </HeroButtons>
      </Hero>
      
      <MainContent>
        <FeaturedSection>
          <SectionTitle>Featured Projects</SectionTitle>
          
          <ProjectsGrid>
            <ProjectCard to="/project1">
              <ProjectIcon>
                <i className="fas fa-robot"></i>
              </ProjectIcon>
              <ProjectTitle>Discord Bot Using LLM API</ProjectTitle>
              <ProjectDescription>
                A Discord bot using GPT APIs with natural language processing, image generation, mathematical reasoning, and OCR capabilities to enhance user interactions.
              </ProjectDescription>
              <ProjectLink>
                Read Case Study
                <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 18">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11v4.833A1.166 1.166 0 0 1 13.833 17H2.167A1.167 1.167 0 0 1 1 15.833V4.167A1.166 1.166 0 0 1 2.167 3h4.618m4.447-2H17v5.768M9.111 8.889l7.778-7.778"/>
                </svg>
              </ProjectLink>
            </ProjectCard>
            
            <ProjectCard to="/project2">
              <ProjectIcon>
                <i className="fas fa-users"></i>
              </ProjectIcon>
              <ProjectTitle>Zone AI – Social Media for Students</ProjectTitle>
              <ProjectDescription>
                A social media platform for students with AI-powered study tools. Features include video/audio calls, note-taking, calendar, file management and Moodle API integration.
              </ProjectDescription>
              <ProjectLink>
                Read Case Study
                <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 18">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11v4.833A1.166 1.166 0 0 1 13.833 17H2.167A1.167 1.167 0 0 1 1 15.833V4.167A1.166 1.166 0 0 1 2.167 3h4.618m4.447-2H17v5.768M9.111 8.889l7.778-7.778"/>
                </svg>
              </ProjectLink>
            </ProjectCard>
            
            <ProjectCard to="/project3">
              <ProjectIcon>
                <i className="fas fa-calendar-alt"></i>
              </ProjectIcon>
              <ProjectTitle>CycleCompass AI</ProjectTitle>
              <ProjectDescription>
                An AI-powered period tracking application with intelligent prediction algorithms, pattern recognition, and personalized health insights for women's wellness.
              </ProjectDescription>
              <ProjectLink>
                Read Case Study
                <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 18">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11v4.833A1.166 1.166 0 0 1 13.833 17H2.167A1.167 1.167 0 0 1 1 15.833V4.167A1.166 1.166 0 0 1 2.167 3h4.618m4.447-2H17v5.768M9.111 8.889l7.778-7.778"/>
                </svg>
              </ProjectLink>
            </ProjectCard>
            
            <ProjectCard to="/project4">
              <ProjectIcon>
                <i className="fas fa-heartbeat"></i>
              </ProjectIcon>
              <ProjectTitle>MediTrack Healthcare Analytics</ProjectTitle>
              <ProjectDescription>
                A comprehensive healthcare data management platform with real-time analytics, Firebase authentication, and multilingual support for tracking 9+ diseases.
              </ProjectDescription>
              <ProjectLink>
                Read Case Study
                <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 18">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11v4.833A1.166 1.166 0 0 1 13.833 17H2.167A1.167 1.167 0 0 1 1 15.833V4.167A1.166 1.166 0 0 1 2.167 3h4.618m4.447-2H17v5.768M9.111 8.889l7.778-7.778"/>
                </svg>
              </ProjectLink>
            </ProjectCard>
            
            <ProjectCard to="/project5">
              <ProjectIcon>
                <i className="fas fa-brain"></i>
              </ProjectIcon>
              <ProjectTitle>Multi-Agent Chatbot</ProjectTitle>
              <ProjectDescription>
                University research project featuring modular AI architecture with MCP integration, universal compatibility, and configurable knowledge sources for academic assistance.
              </ProjectDescription>
              <ProjectLink>
                Read Case Study
                <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 18">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11v4.833A1.166 1.166 0 0 1 13.833 17H2.167A1.167 1.167 0 0 1 1 15.833V4.167A1.166 1.166 0 0 1 2.167 3h4.618m4.447-2H17v5.768M9.111 8.889l7.778-7.778"/>
                </svg>
              </ProjectLink>
            </ProjectCard>
          </ProjectsGrid>
        </FeaturedSection>
        
        <Sidebar>
          <SidebarWidget>
            <WidgetTitle>My Curriculum Vitae</WidgetTitle>
            <CVPreview onClick={() => setShowCVModal(true)}>
              <img src={cvThumbnail} alt="CV Preview" />
              <CVOverlay>
                <span>View CV</span>
              </CVOverlay>
            </CVPreview>
          </SidebarWidget>
          

        </Sidebar>
      </MainContent>
      
      {showCVModal && (
        <ModalBackdrop onClick={() => setShowCVModal(false)}>
          <ModalContent onClick={(e) => e.stopPropagation()}>
            <CloseButton onClick={() => setShowCVModal(false)}>
              <i className="fas fa-times"></i>
            </CloseButton>
            

            
            <LanguageToggleButton 
              onClick={toggleLanguage} 
              className={language === 'en' ? 'active' : ''}
              style={{ left: '120px' }}
            >
              EN
            </LanguageToggleButton>
            
            <LanguageToggleButton 
              onClick={toggleLanguage} 
              className={language === 'fr' ? 'active' : ''}
              style={{ left: '170px' }}
            >
              FR
            </LanguageToggleButton>
            
            <PDFContainer>
              <PDFFrame 
                src={currentCvFile}
                title="CV PDF Viewer"
                onLoad={() => setIsPdfLoading(false)}
              />
              {isPdfLoading && (
                <PDFLoader>
                  <i className="fas fa-spinner fa-spin"></i>
                  <p>Loading PDF...</p>
                </PDFLoader>
              )}
              
              <DownloadButton href={currentCvFile} download={`Chems_Ennajari_CV_${language.toUpperCase()}.pdf`}>
                <i className="fas fa-download"></i> Download CV
              </DownloadButton>
            </PDFContainer>
          </ModalContent>
        </ModalBackdrop>
      )}
    </HomeContainer>
  );
};

export default Home;
