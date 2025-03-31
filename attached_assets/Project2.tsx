import React from 'react';
import styled from 'styled-components';

const ProjectContainer = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  padding: 40px 20px;
`;

const ProjectHeader = styled.div`
  text-align: center;
  margin-bottom: 50px;
`;

const ProjectTitle = styled.h1`
  font-size: 2.5rem;
  color: #50fa7b;
  margin-bottom: 10px;
`;

const ProjectSubtitle = styled.p`
  font-size: 1.2rem;
  color: #bd93f9;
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
  color: #f8f8f2;
  line-height: 1.6;
  
  p {
    margin-bottom: 20px;
  }
`;

const ProjectFeatures = styled.div`
  color: #f8f8f2;
`;

const FeatureList = styled.ul`
  list-style-type: none;
`;

const FeatureItem = styled.li`
  margin-bottom: 15px;
  position: relative;
  padding-left: 30px;
  
  &:before {
    content: '⭐';
    position: absolute;
    left: 0;
    color: #ff79c6;
  }
`;

const TechStack = styled.div`
  margin-top: 40px;
`;

const TechTitle = styled.h3`
  font-size: 1.5rem;
  color: #ff79c6;
  margin-bottom: 20px;
`;

const TechTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

const TechTag = styled.span`
  background-color: #44475a;
  color: #f8f8f2;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 0.9rem;
`;

const ProjectHighlight = styled.div`
  background-color: #282a36;
  border-radius: 8px;
  padding: 20px;
  margin-top: 40px;
`;

const HighlightTitle = styled.h3`
  font-size: 1.3rem;
  color: #ff79c6;
  margin-bottom: 15px;
`;

const Project2 = () => {
  return (
    <ProjectContainer>
      <ProjectHeader>
        <ProjectTitle>Zone AI – Social Media Project for Students</ProjectTitle>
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
          <h2>Key Features</h2>
          <FeatureList>
            <FeatureItem>
              <strong>Video/Audio Calls:</strong> Real-time communication capabilities for virtual study sessions and discussions.
            </FeatureItem>
            <FeatureItem>
              <strong>Note-taking System:</strong> Integrated tools for creating, organizing, and sharing study notes.
            </FeatureItem>
            <FeatureItem>
              <strong>Schedule Management:</strong> Calendar and agenda tools to help students organize their academic schedules.
            </FeatureItem>
            <FeatureItem>
              <strong>File Management:</strong> System for uploading, organizing, and sharing academic files and resources.
            </FeatureItem>
            <FeatureItem>
              <strong>Text Communication:</strong> Messaging features for direct and group conversations.
            </FeatureItem>
            <FeatureItem>
              <strong>Moodle Integration:</strong> Connection with the Moodle learning management system for course assistance.
            </FeatureItem>
          </FeatureList>
          
          <ProjectHighlight>
            <HighlightTitle>Project Vision</HighlightTitle>
            <p>
              Zone AI aims to revolutionize how students interact with technology for educational purposes.
              By combining social networking with AI-powered study tools, the platform addresses common challenges 
              faced by students today: isolation in online learning, difficulty organizing study materials, 
              and the need for peer collaboration. The ongoing development focuses on enhancing AI capabilities 
              to provide increasingly personalized learning assistance.
            </p>
          </ProjectHighlight>
        </ProjectFeatures>
      </ProjectContent>
    </ProjectContainer>
  );
};

export default Project2; 