import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import profilePicture from '../assets/images/profile_picture.png';

const AboutContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
  color: var(--color-text);
`;

// Personal Information styled components
const PersonalInfoContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
  margin-top: 20px;
`;

const PersonalInfoItem = styled.div`
  display: flex;
  align-items: center;
  background-color: var(--color-accent);
  padding: 15px;
  border-radius: 8px;
  box-shadow: var(--shadow-soft);
  transition: transform 0.3s, box-shadow 0.3s;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-medium);
  }
`;

const PersonalInfoIcon = styled.div`
  background-color: var(--color-primary);
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 15px;
  
  i {
    font-size: 1.4rem;
    color: var(--color-accent);
  }
`;

const PersonalInfoContent = styled.div`
  flex: 1;
`;

const PersonalInfoLabel = styled.h4`
  font-size: 0.9rem;
  color: var(--color-text-light);
  margin-bottom: 5px;
  text-transform: uppercase;
  letter-spacing: 1px;
`;

const PersonalInfoValue = styled.div`
  font-size: 1.1rem;
  color: var(--color-text);
  font-weight: 500;

  a {
    color: var(--color-primary);
    text-decoration: none;
    transition: color 0.2s;

    &:hover {
      color: var(--color-purple-dark);
      text-decoration: underline;
    }
  }
`;

// Profile Section Components
const ProfileSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 60px;
  padding: 30px;
  background-color: var(--color-accent);
  border-radius: 10px;
  box-shadow: var(--shadow-soft);
  
  @media (min-width: 768px) {
    flex-direction: row;
    align-items: flex-start;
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

// Education styled components
const EducationContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
  margin-top: 30px;
`;

const EducationCard = styled.div`
  background-color: var(--color-accent);
  border-radius: 8px;
  padding: 25px;
  box-shadow: var(--shadow-soft);
  transition: transform 0.3s, box-shadow 0.3s;
  border-left: 4px solid var(--color-primary);
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-medium);
  }
`; 

const EducationTitle = styled.h3`
  font-size: 1.3rem;
  color: var(--color-primary);
  margin-bottom: 10px;
  font-family: 'Trebuchet MS', sans-serif;
`;

const EducationInstitution = styled.p`
  color: var(--color-text);
  font-family: 'Georgia', serif;
  font-size: 1rem;
`;

// Skill section components
const SkillGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
  margin-top: 30px;
`;

const SkillCategory = styled.div`
  background-color: var(--color-accent);
  border-radius: 8px;
  padding: 20px;
  box-shadow: var(--shadow-soft);
  transition: transform 0.3s, box-shadow 0.3s;
  
  &:hover {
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

// Language section components
const LanguageContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 20px;
  margin-top: 30px;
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

// Hobby section components
const HobbySection = styled.div`
  margin-top: 40px;
`;

const HobbyContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin-top: 20px;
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
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-medium);
    background-color: var(--color-background);
  }
  
  i {
    font-size: 2rem;
    margin-bottom: 15px;
  }
  
  p {
    font-weight: 500;
  }
`;

// Navigation components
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
      {/* Personal Information Section at the top */}
      <SectionTitle>My Personal Information</SectionTitle>
      <PersonalInfoContainer>
        <PersonalInfoItem>
          <PersonalInfoIcon>
            <i className="fas fa-envelope"></i>
          </PersonalInfoIcon>
          <PersonalInfoContent>
            <PersonalInfoLabel>Email</PersonalInfoLabel>
            <PersonalInfoValue>chems.ennajari@gmail.com</PersonalInfoValue>
          </PersonalInfoContent>
        </PersonalInfoItem>
        
        <PersonalInfoItem>
          <PersonalInfoIcon>
            <i className="fas fa-phone"></i>
          </PersonalInfoIcon>
          <PersonalInfoContent>
            <PersonalInfoLabel>Phone</PersonalInfoLabel>
            <PersonalInfoValue>514-699-6205</PersonalInfoValue>
          </PersonalInfoContent>
        </PersonalInfoItem>
        
        <PersonalInfoItem>
          <PersonalInfoIcon>
            <i className="fas fa-map-marker-alt"></i>
          </PersonalInfoIcon>
          <PersonalInfoContent>
            <PersonalInfoLabel>Location</PersonalInfoLabel>
            <PersonalInfoValue>Montreal, Canada</PersonalInfoValue>
          </PersonalInfoContent>
        </PersonalInfoItem>
        
        <PersonalInfoItem>
          <PersonalInfoIcon>
            <i className="fab fa-linkedin"></i>
          </PersonalInfoIcon>
          <PersonalInfoContent>
            <PersonalInfoLabel>LinkedIn</PersonalInfoLabel>
            <PersonalInfoValue>
              <a href="https://www.linkedin.com/in/chems-eddoha-ennajari-250260208" target="_blank" rel="noopener noreferrer">
                Connect on LinkedIn
              </a>
            </PersonalInfoValue>
          </PersonalInfoContent>
        </PersonalInfoItem>
      </PersonalInfoContainer>
      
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
        </ProfileInfo>
      </ProfileSection>
      
      <SectionTitle>Education</SectionTitle>
      <EducationContainer>
        <EducationCard>
          <EducationTitle>Bachelor of Computer Science</EducationTitle>
          <EducationInstitution>University of Montreal | Expected May 2024</EducationInstitution>
        </EducationCard>
        
        <EducationCard>
          <EducationTitle>Baccalaureate: Math-Computer Science</EducationTitle>
          <EducationInstitution>CNED, France | Obtained June 2021</EducationInstitution>
        </EducationCard>
      </EducationContainer>
      
      <SectionTitle>Technical Skills</SectionTitle>
      <SkillGrid>
        <SkillCategory>
          <CategoryTitle>Programming Languages</CategoryTitle>
          <SkillList>
            <SkillItem>Python</SkillItem>
            <SkillItem>C</SkillItem>
            <SkillItem>Java</SkillItem>
            <SkillItem>JavaScript</SkillItem>
            <SkillItem>HTML/CSS</SkillItem>
            <SkillItem>SQL/NoSQL</SkillItem>
            <SkillItem>R</SkillItem>
            <SkillItem>Haskell</SkillItem>
          </SkillList>
        </SkillCategory>
        
        <SkillCategory>
          <CategoryTitle>Technologies & Tools</CategoryTitle>
          <SkillList>
            <SkillItem>Visual Studio</SkillItem>
            <SkillItem>Linux</SkillItem>
            <SkillItem>SQL</SkillItem>
            <SkillItem>GIT</SkillItem>
            <SkillItem>Office 360 Suite</SkillItem>
          </SkillList>
        </SkillCategory>
        
        <SkillCategory>
          <CategoryTitle>Other Skills</CategoryTitle>
          <SkillList>
            <SkillItem>Algorithms</SkillItem>
            <SkillItem>Data Manipulation</SkillItem>
            <SkillItem>Model Refinement and Deployment</SkillItem>
            <SkillItem>Open Source LLM Models</SkillItem>
            <SkillItem>RAG (Retrieval-Augmented Generation)</SkillItem>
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