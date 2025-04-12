import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import cvFile from '../assets/files/cv_chems_ennajari.pdf';
import cvThumbnail from '../assets/images/cv_thumbnail.png';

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
  background-color: white;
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

const ArticlesList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 40px;
`;

const Article = styled.article`
  background-color: var(--color-card);
  border-radius: 12px;
  overflow: hidden;
  transition: all 0.3s;
  box-shadow: var(--shadow-card);
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-medium);
  }
`;

const ArticleImage = styled.div`
  height: 220px;
  background-position: center;
  background-size: cover;
  position: relative;
  overflow: hidden;
`;

const ArticleOverlay = styled.div`
  position: absolute;
  inset: 0;
  opacity: 0.15;
  background-size: cover;
  background-position: center;
`;

const IconContainer = styled.div`
  position: absolute;
  top: 15px;
  right: 15px;
  background-color: var(--color-primary);
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  color: white;
  font-size: 16px;
  box-shadow: var(--shadow-soft);
`;

const ArticleContent = styled.div`
  padding: 30px;
`;

const ArticleTitle = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 12px;
  color: var(--color-heading);
  transition: color 0.2s;
  
  &:hover {
    color: var(--color-primary-dark);
  }
`;

const ArticleDescription = styled.p`
  color: var(--color-text);
  margin-bottom: 20px;
  line-height: 1.6;
`;

const ReadMoreLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  color: var(--color-primary-dark);
  font-weight: 600;
  transition: all 0.2s;
  border-bottom: 1px solid transparent;
  padding-bottom: 2px;
  
  &:hover {
    color: var(--color-primary-dark);
    border-bottom: 1px solid var(--color-primary-dark);
  }
  
  i {
    margin-left: 6px;
    font-size: 14px;
    transition: transform 0.2s;
  }
  
  &:hover i {
    transform: translateX(3px);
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
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-medium);
  }
  
  img {
    width: 100%;
    height: auto;
    display: block;
  }
`;

const CVOverlay = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: rgba(93, 74, 138, 0.3);
  opacity: 0;
  transition: opacity 0.3s;
  
  &:hover {
    opacity: 1;
  }
  
  span {
    background-color: var(--color-primary-dark);
    color: var(--color-button-text);
    padding: 8px 16px;
    border-radius: 20px;
    font-weight: 600;
    box-shadow: var(--shadow-soft);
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

const PDFEmbed = styled.iframe`
  width: 100%;
  height: 100%;
  border: none;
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

const Home = () => {
  const [showCVModal, setShowCVModal] = useState(false);

  return (
    <HomeContainer>
      <Hero>
        <Title>Welcome to My Digital Portfolio</Title>
        <Subtitle>
          Explore my projects, skills, and experiences through an interactive showcase
          that includes a unique game-based navigation experience.
        </Subtitle>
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
          
          <ArticlesList>
            <Article>
              <ArticleImage>
                <ArticleOverlay style={{ 
                  backgroundImage: `url('https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')` 
                }} />
                <IconContainer>
                  <i className="fab fa-discord"></i>
                </IconContainer>
              </ArticleImage>
              <ArticleContent>
                <ArticleTitle>Discord Bot Using LLM API</ArticleTitle>
                <ArticleDescription>
                  A sophisticated Discord bot that harnesses the power of advanced language models through GPT-3.5/GPT-4 API. This bot offers extensive capabilities including natural language processing, image generation, mathematical reasoning, and optical character recognition to enhance user interactions.
                </ArticleDescription>
                <ReadMoreLink to="/project1">
                  Read Case Study <i className="fas fa-arrow-right"></i>
                </ReadMoreLink>
              </ArticleContent>
            </Article>
            
            <Article>
              <ArticleImage>
                <ArticleOverlay style={{ 
                  backgroundImage: `url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')` 
                }} />
                <IconContainer>
                  <i className="fas fa-users"></i>
                </IconContainer>
              </ArticleImage>
              <ArticleContent>
                <ArticleTitle>Zone AI – Social Media for Students</ArticleTitle>
                <ArticleDescription>
                  An innovative social media platform specifically designed for students that seamlessly integrates AI-powered study assistance tools. Zone AI creates a collaborative environment where students can connect, share resources, and leverage artificial intelligence to enhance their learning experience.
                </ArticleDescription>
                <ReadMoreLink to="/project2">
                  Read Case Study <i className="fas fa-arrow-right"></i>
                </ReadMoreLink>
              </ArticleContent>
            </Article>
          </ArticlesList>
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
          
          <SidebarWidget>
            <WidgetTitle>Connect With Me</WidgetTitle>
            <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginTop: '20px' }}>
              <a 
                href="#" 
                style={{ 
                  color: 'var(--color-heading)', 
                  fontSize: '24px', 
                  transition: 'all 0.2s',
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: 'var(--color-accent)'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--color-primary-light)';
                  e.currentTarget.style.color = 'var(--color-button-text)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--color-accent)';
                  e.currentTarget.style.color = 'var(--color-heading)';
                }}
              >
                <i className="fab fa-github"></i>
              </a>
              <a 
                href="#" 
                style={{ 
                  color: 'var(--color-heading)', 
                  fontSize: '24px', 
                  transition: 'all 0.2s',
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: 'var(--color-accent)'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--color-primary-light)';
                  e.currentTarget.style.color = 'var(--color-button-text)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--color-accent)';
                  e.currentTarget.style.color = 'var(--color-heading)';
                }}
              >
                <i className="fab fa-linkedin"></i>
              </a>
              <a 
                href="#" 
                style={{ 
                  color: 'var(--color-heading)', 
                  fontSize: '24px', 
                  transition: 'all 0.2s',
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: 'var(--color-accent)'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--color-primary-light)';
                  e.currentTarget.style.color = 'var(--color-button-text)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--color-accent)';
                  e.currentTarget.style.color = 'var(--color-heading)';
                }}
              >
                <i className="fab fa-twitter"></i>
              </a>
              <a 
                href="#" 
                style={{ 
                  color: 'var(--color-heading)', 
                  fontSize: '24px', 
                  transition: 'all 0.2s',
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: 'var(--color-accent)'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--color-primary-light)';
                  e.currentTarget.style.color = 'var(--color-button-text)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--color-accent)';
                  e.currentTarget.style.color = 'var(--color-heading)';
                }}
              >
                <i className="fas fa-envelope"></i>
              </a>
            </div>
          </SidebarWidget>
        </Sidebar>
      </MainContent>
      
      {showCVModal && (
        <ModalBackdrop onClick={() => setShowCVModal(false)}>
          <ModalContent onClick={(e) => e.stopPropagation()}>
            <CloseButton onClick={() => setShowCVModal(false)}>
              <i className="fas fa-times"></i>
            </CloseButton>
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
