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
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 30px;
  margin-top: 40px;
  
  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 40px;
  }
  
  @media (min-width: 1200px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

const ProjectCircle = styled.article`
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%);
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 20px;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  box-shadow: var(--shadow-card);
  overflow: hidden;
  
  &:before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%);
    border-radius: 50%;
    opacity: 0;
    transition: opacity 0.3s;
  }
  
  &:hover {
    transform: translateY(-10px) scale(1.05);
    box-shadow: var(--shadow-large);
    
    &:before {
      opacity: 1;
    }
  }
  
  &:nth-child(1) {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  }
  
  &:nth-child(2) {
    background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  }
  
  &:nth-child(3) {
    background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  }
  
  &:nth-child(4) {
    background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
  }
  
  &:nth-child(5) {
    background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
  }
`;

const ProjectIcon = styled.div`
  font-size: 3rem;
  color: white;
  margin-bottom: 15px;
  opacity: 0.9;
  
  @media (max-width: 768px) {
    font-size: 2.5rem;
    margin-bottom: 10px;
  }
`;

const ProjectTitle = styled.h3`
  font-size: 1.3rem;
  color: white;
  font-weight: 700;
  margin-bottom: 8px;
  line-height: 1.2;
  
  @media (max-width: 768px) {
    font-size: 1.1rem;
  }
`;

const ProjectCategory = styled.p`
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.8);
  font-weight: 500;
  
  @media (max-width: 768px) {
    font-size: 0.8rem;
  }
`;

const ProjectDescription = styled.p`
  display: none;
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
            <ProjectCircle as={Link} to="/project1">
              <ProjectIcon>
                <i className="fas fa-robot"></i>
              </ProjectIcon>
              <ProjectTitle>Discord Bot</ProjectTitle>
              <ProjectCategory>AI & Chat Integration</ProjectCategory>
            </ProjectCircle>
            
            <ProjectCircle as={Link} to="/project2">
              <ProjectIcon>
                <i className="fas fa-users"></i>
              </ProjectIcon>
              <ProjectTitle>Zone AI</ProjectTitle>
              <ProjectCategory>Social Media Platform</ProjectCategory>
            </ProjectCircle>
            
            <ProjectCircle as={Link} to="/project3">
              <ProjectIcon>
                <i className="fas fa-calendar-alt"></i>
              </ProjectIcon>
              <ProjectTitle>CycleCompass AI</ProjectTitle>
              <ProjectCategory>Health & AI Tracking</ProjectCategory>
            </ProjectCircle>
            
            <ProjectCircle as={Link} to="/project4">
              <ProjectIcon>
                <i className="fas fa-heartbeat"></i>
              </ProjectIcon>
              <ProjectTitle>MediTrack</ProjectTitle>
              <ProjectCategory>Healthcare Analytics</ProjectCategory>
            </ProjectCircle>
            
            <ProjectCircle as={Link} to="/project5">
              <ProjectIcon>
                <i className="fas fa-brain"></i>
              </ProjectIcon>
              <ProjectTitle>Multi-Agent Chatbot</ProjectTitle>
              <ProjectCategory>University Research</ProjectCategory>
            </ProjectCircle>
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
