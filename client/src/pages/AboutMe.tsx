import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import profilePicture from '../assets/images/profile_picture.png';

const AboutContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
  color: var(--color-text);
  width: 100%;
  box-sizing: border-box;
  
  /* LinkedIn browser specific overrides */
  .linkedin-context & {
    width: 100% !important;
    max-width: 100% !important;
    margin: 0 !important;
    padding: 20px 10px !important;
  }
`;

const ProfileSection = styled.div`
  display: -webkit-flex;
  display: flex;
  -webkit-flex-direction: column;
  flex-direction: column;
  -webkit-align-items: center;
  align-items: center;
  margin-bottom: 60px;
  padding: 30px;
  background-color: var(--color-accent);
  border-radius: 10px;
  box-shadow: var(--shadow-soft);
  width: 100%;
  box-sizing: border-box;
  -webkit-flex-shrink: 0;
  flex-shrink: 0;
  
  @media (min-width: 768px) {
    -webkit-flex-direction: row;
    flex-direction: row;
    -webkit-align-items: flex-start;
    align-items: flex-start;
  }
  
  @media (max-width: 768px) {
    margin-bottom: 40px;
    padding: 20px;
  }
`;

const ProfileAvatar = styled.div`
  width: 200px;
  height: 200px;
  border-radius: 50%;
  overflow: hidden;
  margin-bottom: 20px;
  border: 4px solid var(--color-primary);
  box-shadow: var(--shadow-medium);
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  @media (min-width: 768px) {
    margin-right: 40px;
    margin-bottom: 0;
  }
`;

const ProfileInfo = styled.div`
  flex: 1;
`;

const PageTitle = styled.h1`
  font-size: 2.5rem;
  color: var(--color-primary);
  margin-bottom: 10px;
  font-family: 'Trebuchet MS', sans-serif;
  letter-spacing: 1px;
  text-transform: uppercase;
  position: relative;
  display: inline-block;
  text-align: center;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
  font-kerning: auto;
  
  @media (max-width: 768px) {
    font-size: 2rem;
    text-align: center;
    letter-spacing: 0.8px;
    line-height: 1.1;
  }
  
  @media (max-width: 480px) {
    font-size: 1.6rem;
    letter-spacing: 0.5px;
    line-height: 1.1;
  }
  
  /* Chrome-specific font improvements */
  @supports (-webkit-appearance: none) and (not (-webkit-overflow-scrolling: touch)) {
    font-weight: 600;
    letter-spacing: 0.8px;
  }
  
  @media (min-width: 768px) {
    text-align: left;
  }
  
  &::after {
    content: '';
    position: absolute;
    bottom: -5px;
    left: 0;
    width: 100%;
    height: 2px;
    background: linear-gradient(to right, var(--color-primary), var(--color-peach));
  }
`;

const ProfileDesc = styled.p`
  color: var(--color-text);
  font-size: 1.2rem;
  line-height: 1.6;
  margin-bottom: 20px;
  font-family: 'Georgia', serif;
  letter-spacing: 0.3px;
  text-align: center;
  
  @media (max-width: 768px) {
    font-size: 1.1rem;
    text-align: center;
  }
  
  @media (max-width: 480px) {
    font-size: 1rem;
  }
  
  @media (min-width: 768px) {
    text-align: left;
  }
`;

const ContactInfo = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  margin-bottom: 30px;
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  background-color: var(--color-secondary);
  padding: 10px 15px;
  border-radius: 6px;
  transition: transform 0.2s;
  color: white;
  
  &:hover {
    transform: translateY(-2px);
  }
  
  i {
    margin-right: 10px;
    color: white;
  }
`;

const SectionTitle = styled.h2`
  font-size: 2.2rem;
  color: var(--color-primary);
  margin: 40px 0 20px;
  position: relative;
  padding-bottom: 10px;
  display: inline-block;
  font-weight: 600;
  letter-spacing: 1px;
  font-family: 'Trebuchet MS', sans-serif;
  
  @media (max-width: 768px) {
    font-size: 1.8rem;
    margin: 30px 0 15px;
  }
  
  @media (max-width: 480px) {
    font-size: 1.6rem;
  }
  
  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 2px;
    background: linear-gradient(to right, var(--color-primary), transparent);
  }
`;

const SkillGrid = styled.div`
  display: -webkit-flex;
  display: flex;
  -webkit-flex-wrap: wrap;
  flex-wrap: wrap;
  gap: 20px;
  margin-top: 30px;
  -webkit-justify-content: space-between;
  justify-content: space-between;
`;

const SkillCategory = styled.div`
  background-color: var(--color-accent);
  border-radius: 8px;
  padding: 20px;
  box-shadow: var(--shadow-soft);
  transition: transform 0.3s, box-shadow 0.3s;
  -webkit-flex: 1;
  flex: 1;
  min-width: 220px;
  max-width: calc(25% - 15px);
  -webkit-flex-shrink: 0;
  flex-shrink: 0;
  width: 100%;
  box-sizing: border-box;
  
  @media (max-width: 1200px) {
    max-width: calc(50% - 10px);
    min-width: 200px;
  }
  
  @media (max-width: 768px) {
    max-width: 100%;
    min-width: 100%;
    margin-bottom: 15px;
  }
  
  &:hover {
    -webkit-transform: translateY(-5px);
    transform: translateY(-5px);
    box-shadow: var(--shadow-medium);
  }
`;

const CategoryTitle = styled.h3`
  font-size: 1.3rem;
  color: var(--color-primary);
  margin-bottom: 15px;
`;

const SkillList = styled.ul`
  list-style-type: none;
`;

const SkillItem = styled.li`
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  color: var(--color-text);
  
  &::before {
    content: '▹';
    color: var(--color-primary);
    margin-right: 10px;
  }
`;

const LanguageContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 20px;
  margin-top: 30px;
  width: 100%;
  box-sizing: border-box;
  
  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
    gap: 15px;
  }
  
  @media (max-width: 480px) {
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    gap: 10px;
  }
`;

const LanguageCard = styled.div`
  background-color: var(--color-accent);
  border-radius: 8px;
  padding: 20px;
  text-align: center;
  box-shadow: var(--shadow-soft);
  transition: transform 0.3s ease, box-shadow 0.3s;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-medium);
  }
`;

const LanguageName = styled.h3`
  font-size: 1.2rem;
  color: var(--color-primary);
  margin-bottom: 10px;
`;

const LanguageLevel = styled.div`
  background-color: var(--color-background);
  height: 10px;
  border-radius: 5px;
  overflow: hidden;
  margin-top: 10px;
`;

const LanguageFill = styled.div<{ percent: number }>`
  height: 100%;
  width: ${props => props.percent}%;
  background-color: ${props => 
    props.percent > 80 ? 'var(--color-purple-dark)' :
    props.percent > 50 ? 'var(--color-purple-light)' : 
    props.percent > 30 ? 'var(--color-pink)' : 'var(--color-peach)'
  };
`;

const LevelLabel = styled.p`
  font-size: 0.9rem;
  color: var(--color-text);
  margin-top: 5px;
  font-family: 'Georgia', serif;
`;

const HobbySection = styled.div`
  margin-top: 40px;
`;

const HobbyContainer = styled.div`
  display: -webkit-flex;
  display: flex;
  -webkit-flex-wrap: wrap;
  flex-wrap: wrap;
  gap: 20px;
  margin-top: 20px;
  -webkit-justify-content: center;
  justify-content: center;
  width: 100%;
  box-sizing: border-box;
  
  @media (max-width: 768px) {
    gap: 15px;
    -webkit-justify-content: center;
    justify-content: center;
  }
  
  @media (max-width: 480px) {
    gap: 10px;
  }
`;

const HobbyCard = styled.div`
  background-color: var(--color-accent);
  border-radius: 8px;
  padding: 20px;
  width: 150px;
  text-align: center;
  box-shadow: var(--shadow-soft);
  transition: all 0.3s ease;
  border-top-width: 3px;
  border-top-style: solid;
  
  @media (max-width: 768px) {
    width: 130px;
    padding: 15px;
  }
  
  @media (max-width: 480px) {
    width: calc(50% - 5px);
    min-width: 120px;
    padding: 12px;
  }
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-medium);
    background-color: var(--color-background);
  }
  
  i {
    font-size: 2rem;
    margin-bottom: 15px;
    
    @media (max-width: 768px) {
      font-size: 1.8rem;
      margin-bottom: 12px;
    }
    
    @media (max-width: 480px) {
      font-size: 1.6rem;
      margin-bottom: 10px;
    }
  }
  
  p {
    font-weight: 500;
    font-size: 14px;
    
    @media (max-width: 480px) {
      font-size: 13px;
    }
  }
`;

const SocialLinks = styled.div`
  display: -webkit-flex;
  display: flex;
  margin-top: 15px;
  -webkit-justify-content: center;
  justify-content: center;
  width: 100%;
  box-sizing: border-box;
  
  @media (min-width: 768px) {
    -webkit-justify-content: flex-start;
    justify-content: flex-start;
  }
`;

const LinkedInButton = styled.a`
  display: flex;
  align-items: center;
  background-color: var(--color-primary);
  color: var(--color-accent);
  padding: 10px 15px;
  border-radius: 6px;
  font-weight: 500;
  transition: all 0.3s ease;
  text-decoration: none;
  
  i {
    font-size: 1.3rem;
    margin-right: 10px;
  }
  
  &:hover {
    background-color: var(--color-purple-dark);
    transform: translateY(-3px);
    box-shadow: var(--shadow-medium);
    color: var(--color-peach);
    text-decoration: none;
  }
`;

const BackToHome = styled(Link)`
  display: inline-block;
  margin-top: 40px;
  padding: 10px 20px;
  background-color: var(--color-primary);
  color: var(--color-accent);
  border-radius: 4px;
  transition: all 0.3s;
  
  &:hover {
    background-color: var(--color-purple-dark);
    text-decoration: none;
    transform: translateY(-2px);
    box-shadow: var(--shadow-soft);
    color: var(--color-peach);
  }
  
  i {
    margin-right: 8px;
  }
`;

const AboutMe: React.FC = () => {
  return (
    <AboutContainer>
      <ProfileSection>
        <ProfileAvatar>
          <img src={profilePicture} alt="Chems-Eddoha Ennajari" />
        </ProfileAvatar>
        <ProfileInfo>
          <PageTitle>CHEMS-EDDOHA ENNAJARI</PageTitle>
          <ProfileDesc>
            Computer Science student at the University of Montreal with expertise in programming and AI technologies.
            Passionate about creating intelligent applications and solving complex problems with code.
          </ProfileDesc>
          <ContactInfo>
            <ContactItem>
              <i className="fas fa-envelope"></i>
              chems.ennajari@gmail.com
            </ContactItem>
            <ContactItem>
              <i className="fas fa-phone"></i>
              514-699-6205
            </ContactItem>
            <ContactItem>
              <i className="fas fa-map-marker-alt"></i>
              Montreal, Canada
            </ContactItem>
          </ContactInfo>
          <SocialLinks>
            <LinkedInButton href="https://www.linkedin.com/in/chems-eddoha-ennajari-250260208" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-linkedin"></i>
              Connect on LinkedIn
            </LinkedInButton>
          </SocialLinks>
        </ProfileInfo>
      </ProfileSection>
      
      <SectionTitle>Education</SectionTitle>
      <div style={{ maxWidth: '100%', width: '100%' }}>
        <SkillCategory style={{ maxWidth: '100%' }}>
          <CategoryTitle>Bachelor of Computer Science</CategoryTitle>
          <p style={{ color: 'var(--color-text)', marginBottom: '20px' }}>University of Montreal | Expected May 2025</p>
          
          <CategoryTitle>Baccalaureate: Math-Computer Science</CategoryTitle>
          <p style={{ color: 'var(--color-text)' }}>CNED, France | Obtained June 2021</p>
        </SkillCategory>
      </div>
      
      <SectionTitle>Technical Skills</SectionTitle>
      <SkillGrid>
        <SkillCategory>
          <CategoryTitle>Programming Languages</CategoryTitle>
          <SkillList>
            <SkillItem>Python</SkillItem>
            <SkillItem>TypeScript</SkillItem>
            <SkillItem>JavaScript</SkillItem>
            <SkillItem>C</SkillItem>
            <SkillItem>Java</SkillItem>
            <SkillItem>HTML/CSS</SkillItem>
            <SkillItem>SQL/NoSQL</SkillItem>
            <SkillItem>R</SkillItem>
            <SkillItem>Haskell</SkillItem>
          </SkillList>
        </SkillCategory>
        
        <SkillCategory>
          <CategoryTitle>Technologies and Tools</CategoryTitle>
          <SkillList>
            <SkillItem>Next.js 14/15</SkillItem>
            <SkillItem>React 19</SkillItem>
            <SkillItem>Node.js</SkillItem>
            <SkillItem>Express.js</SkillItem>
            <SkillItem>Firebase</SkillItem>
            <SkillItem>Firestore</SkillItem>
            <SkillItem>MongoDB</SkillItem>
            <SkillItem>Tailwind CSS</SkillItem>
            <SkillItem>Framer Motion</SkillItem>
            <SkillItem>Visual Studio Code</SkillItem>
            <SkillItem>Linux</SkillItem>
            <SkillItem>GIT</SkillItem>
          </SkillList>
        </SkillCategory>
        
        <SkillCategory>
          <CategoryTitle>AI & Data Science</CategoryTitle>
          <SkillList>
            <SkillItem>Machine Learning</SkillItem>
            <SkillItem>Multi-Agent Architecture</SkillItem>
            <SkillItem>Model Context Protocol (MCP)</SkillItem>
            <SkillItem>OpenAI GPT-4 Integration</SkillItem>
            <SkillItem>Open Source LLM Models</SkillItem>
            <SkillItem>RAG (Retrieval-Augmented Generation)</SkillItem>
            <SkillItem>Natural Language Processing</SkillItem>
            <SkillItem>Data Analytics & Visualization</SkillItem>
            <SkillItem>Pattern Recognition</SkillItem>
          </SkillList>
        </SkillCategory>
        
        <SkillCategory>
          <CategoryTitle>Libraries & UI Components</CategoryTitle>
          <SkillList>
            <SkillItem>TanStack Query</SkillItem>
            <SkillItem>Radix UI</SkillItem>
            <SkillItem>shadcn/ui</SkillItem>
            <SkillItem>Recharts</SkillItem>
            <SkillItem>Chart.js</SkillItem>
            <SkillItem>Discord.py</SkillItem>
            <SkillItem>Pandas</SkillItem>
            <SkillItem>PyPDF2</SkillItem>
            <SkillItem>Multiprocessing</SkillItem>
          </SkillList>
        </SkillCategory>
        
        <SkillCategory>
          <CategoryTitle>APIs & External Services</CategoryTitle>
          <SkillList>
            <SkillItem>OpenAI API</SkillItem>
            <SkillItem>Planifium API</SkillItem>
            <SkillItem>Google Cloud Vision</SkillItem>
            <SkillItem>Mathpix</SkillItem>
            <SkillItem>Wolfram Alpha</SkillItem>
            <SkillItem>Moodle API</SkillItem>
            <SkillItem>REST APIs</SkillItem>
          </SkillList>
        </SkillCategory>
      </SkillGrid>
      
      <SectionTitle>Languages</SectionTitle>
      <LanguageContainer>
        <LanguageCard>
          <LanguageName>French</LanguageName>
          <LanguageLevel>
            <LanguageFill percent={100} />
          </LanguageLevel>
          <LevelLabel>Fluent (C2)</LevelLabel>
        </LanguageCard>
        
        <LanguageCard>
          <LanguageName>English</LanguageName>
          <LanguageLevel>
            <LanguageFill percent={90} />
          </LanguageLevel>
          <LevelLabel>Advanced (C1)</LevelLabel>
        </LanguageCard>
        
        <LanguageCard>
          <LanguageName>Arabic</LanguageName>
          <LanguageLevel>
            <LanguageFill percent={100} />
          </LanguageLevel>
          <LevelLabel>Fluent (C2)</LevelLabel>
        </LanguageCard>
        
        <LanguageCard>
          <LanguageName>Korean</LanguageName>
          <LanguageLevel>
            <LanguageFill percent={20} />
          </LanguageLevel>
          <LevelLabel>Beginner (A1)</LevelLabel>
        </LanguageCard>
      </LanguageContainer>
      
      <SectionTitle>Hobbies & Interests</SectionTitle>
      <HobbyContainer>
        <HobbyCard style={{ borderTop: '3px solid var(--color-purple-dark)' }}>
          <i className="fas fa-laptop-code" style={{ color: 'var(--color-purple-dark)' }}></i>
          <p>Programming</p>
        </HobbyCard>
        
        <HobbyCard style={{ borderTop: '3px solid var(--color-purple-light)' }}>
          <i className="fas fa-book" style={{ color: 'var(--color-purple-light)' }}></i>
          <p>Reading</p>
        </HobbyCard>
        
        <HobbyCard style={{ borderTop: '3px solid var(--color-pink)' }}>
          <i className="fas fa-gamepad" style={{ color: 'var(--color-pink)' }}></i>
          <p>Gaming</p>
        </HobbyCard>
        
        <HobbyCard style={{ borderTop: '3px solid var(--color-primary)' }}>
          <i className="fas fa-brain" style={{ color: 'var(--color-primary)' }}></i>
          <p>AI Research</p>
        </HobbyCard>
        
        <HobbyCard style={{ borderTop: '3px solid var(--color-peach)' }}>
          <i className="fas fa-language" style={{ color: 'var(--color-peach)' }}></i>
          <p>Language Learning</p>
        </HobbyCard>
      </HobbyContainer>
      
      <BackToHome to="/">
        <i className="fas fa-arrow-left"></i> Back to Home
      </BackToHome>
    </AboutContainer>
  );
};

export default AboutMe;