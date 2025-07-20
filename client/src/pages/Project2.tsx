import React from 'react';
import styled from 'styled-components';
import BackgroundPattern from '../components/BackgroundPattern';

const ProjectContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  font-family: 'Nunito Sans', sans-serif;
  
  @media (min-width: 768px) {
    padding: 40px 30px;
  }
`;

const ProjectHeader = styled.div`
  position: relative;
  text-align: center;
  margin-bottom: 60px;
  padding-bottom: 40px;
  border-bottom: 1px solid var(--color-border);
  overflow: hidden;
`;

const ProjectTitle = styled.h1`
  position: relative;
  z-index: 1;
  font-size: 2.5rem;
  color: var(--color-heading);
  margin-bottom: 16px;
  font-family: 'Playfair Display', serif;
`;

const ProjectSubtitle = styled.p`
  position: relative;
  z-index: 1;
  font-size: 1.2rem;
  color: var(--color-text-light);
  font-family: 'Nunito Sans', sans-serif;
  max-width: 800px;
  margin: 0 auto 20px;
  line-height: 1.6;
`;

const ProjectContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ProjectDescription = styled.div`
  color: var(--color-text);
  line-height: 1.7;
  max-width: 100%;
  
  p {
    margin-bottom: 20px;
    font-family: 'Nunito Sans', sans-serif;
  }
`;

const ProjectFeatures = styled.div`
  color: var(--color-text);
  font-family: 'Nunito Sans', sans-serif;
`;

const FeatureList = styled.ul`
  list-style-type: none;
  margin: 20px 0;
`;

const FeatureItem = styled.li`
  margin-bottom: 16px;
  position: relative;
  padding-left: 30px;
  
  &:before {
    content: '•';
    position: absolute;
    left: 0;
    color: var(--color-primary-dark);
    font-size: 1.5rem;
    line-height: 1;
  }
`;

const TechStack = styled.div`
  margin-top: 40px;
`;

const TechTitle = styled.h3`
  font-size: 1.5rem;
  color: var(--color-heading);
  margin-bottom: 20px;
  font-family: 'Playfair Display', serif;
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

const TechTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

const TechTag = styled.span`
  background-color: var(--color-accent);
  color: var(--color-primary-dark);
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 500;
  box-shadow: var(--shadow-soft);
  transition: all 0.2s;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: var(--shadow-medium);
    background-color: var(--color-primary-light);
    color: var(--color-heading);
  }
`;



const ProjectVision = styled.div`
  background-color: var(--color-background);
  border-radius: 12px;
  padding: 30px;
  margin-top: 60px;
  box-shadow: var(--shadow-medium);
  border: 1px solid var(--color-border);
`;

const VisionTitle = styled.h3`
  font-size: 1.5rem;
  color: var(--color-heading);
  margin-bottom: 20px;
  font-family: 'Playfair Display', serif;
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

const VisionGridContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  margin-top: 40px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const VisionCard = styled.div`
  background-color: var(--color-accent);
  border-radius: 12px;
  padding: 24px;
  text-align: center;
  box-shadow: var(--shadow-soft);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-medium);
  }
`;

const VisionIcon = styled.div`
  font-size: 2rem;
  color: var(--color-primary-dark);
  margin-bottom: 16px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const VisionCardTitle = styled.h4`
  font-weight: bold;
  margin-bottom: 12px;
  color: var(--color-heading);
  font-family: 'Playfair Display', serif;
  font-size: 1.2rem;
`;

const VisionCardDescription = styled.p`
  font-size: 1rem;
  color: var(--color-text);
  line-height: 1.5;
  font-family: 'Nunito Sans', sans-serif;
`;

const Project2 = () => {
  return (
    <ProjectContainer>
      <ProjectHeader>
        <BackgroundPattern />
        <ProjectTitle>Zone AI – Social Media for Students</ProjectTitle>
        <ProjectSubtitle>Summer 2023 - Present</ProjectSubtitle>
      </ProjectHeader>
      
      <ProjectContent>
        <ProjectDescription>
          <p>
            Zone AI is an innovative social media platform specifically designed for students. The platform aims to 
            create a dedicated digital space where students can connect, collaborate, and enhance their learning experience.
          </p>
          <p>
            What sets Zone AI apart is its integration of artificial intelligence tools that provide assistance with 
            studying and various academic tasks. The platform is built using modern web technologies with a focus on 
            creating a seamless and intuitive user experience.
          </p>
          <p>
            The project represents my interest in combining social connectivity with practical AI applications to 
            solve real-world problems for students, making education more accessible and collaborative.
          </p>
          
          <TechStack>
            <TechTitle>Technologies Used</TechTitle>
            <TechTags>
              <TechTag>Next.js</TechTag>
              <TechTag>Node.js</TechTag>
              <TechTag>React</TechTag>
              <TechTag>JavaScript</TechTag>
              <TechTag>Python</TechTag>
              <TechTag>Tailwind CSS</TechTag>
              <TechTag>Firestore</TechTag>
              <TechTag>Moodle API</TechTag>
            </TechTags>
          </TechStack>
        </ProjectDescription>
        
        <ProjectFeatures>
          <TechTitle>Key Features</TechTitle>
          <FeatureList>
            <FeatureItem>
              <span className="font-medium">Video/Audio Calls:</span> Real-time communication capabilities for virtual study sessions and discussions.
            </FeatureItem>
            <FeatureItem>
              <span className="font-medium">Note-taking System:</span> Integrated tools for creating, organizing, and sharing study notes.
            </FeatureItem>
            <FeatureItem>
              <span className="font-medium">Schedule Management:</span> Calendar and agenda tools to help students organize their academic schedules.
            </FeatureItem>
            <FeatureItem>
              <span className="font-medium">File Management:</span> System for uploading, organizing, and sharing academic files and resources.
            </FeatureItem>
            <FeatureItem>
              <span className="font-medium">Text Communication:</span> Messaging features for direct and group conversations.
            </FeatureItem>
            <FeatureItem>
              <span className="font-medium">Moodle Integration:</span> Connection with the Moodle learning management system for course assistance.
            </FeatureItem>
          </FeatureList>
        </ProjectFeatures>
      </ProjectContent>
      
      {/* Project Vision */}
      <ProjectVision>
        <VisionTitle>Project Vision</VisionTitle>
        <p style={{ 
          color: 'var(--color-text)', 
          fontFamily: 'Nunito Sans, sans-serif',
          lineHeight: '1.7',
          marginBottom: '20px'
        }}>
          Zone AI aims to revolutionize how students interact with technology for educational purposes.
          By combining social networking with AI-powered study tools, the platform addresses common challenges 
          faced by students today: isolation in online learning, difficulty organizing study materials, 
          and the need for peer collaboration.
        </p>
        <p style={{ 
          color: 'var(--color-text)', 
          fontFamily: 'Nunito Sans, sans-serif',
          lineHeight: '1.7',
          marginBottom: '20px'
        }}>
          The ongoing development focuses on enhancing AI capabilities to provide increasingly personalized 
          learning assistance while building a community of students who can support each other academically and socially.
        </p>
        
        <VisionGridContainer>
          <VisionCard>
            <VisionIcon>
              <i className="fas fa-graduation-cap"></i>
            </VisionIcon>
            <VisionCardTitle>Learn Together</VisionCardTitle>
            <VisionCardDescription>
              Collaborative learning environments enhanced by AI guidance
            </VisionCardDescription>
          </VisionCard>
          
          <VisionCard>
            <VisionIcon>
              <i className="fas fa-brain"></i>
            </VisionIcon>
            <VisionCardTitle>AI Tutoring</VisionCardTitle>
            <VisionCardDescription>
              Personalized tutoring based on learning patterns and strengths
            </VisionCardDescription>
          </VisionCard>
          
          <VisionCard>
            <VisionIcon>
              <i className="fas fa-calendar-alt"></i>
            </VisionIcon>
            <VisionCardTitle>Stay Organized</VisionCardTitle>
            <VisionCardDescription>
              Smart scheduling and task management for academic success
            </VisionCardDescription>
          </VisionCard>
        </VisionGridContainer>
      </ProjectVision>
    </ProjectContainer>
  );
};

export default Project2;
