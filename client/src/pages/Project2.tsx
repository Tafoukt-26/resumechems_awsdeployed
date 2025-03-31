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

const ProjectMockup = styled.div`
  background-color: #282a36;
  border-radius: 8px;
  padding: 24px;
  margin-top: 40px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
`;

const MockupTitle = styled.h3`
  font-size: 1.3rem;
  color: #ff79c6;
  margin-bottom: 24px;
`;

const MockupGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-bottom: 24px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const MockupCard = styled.div`
  background-color: #121212;
  border-radius: 8px;
  padding: 16px;
  box-shadow: inset 0 2px 10px rgba(0, 0, 0, 0.3);
`;

const MockupHeader = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 16px;
`;

const MockupAvatar = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 12px;
  color: white;
`;

const MockupUserName = styled.div`
  color: white;
  font-weight: medium;
`;

const MockupContent = styled.div`
  background-color: #2a2a2a;
  border-radius: 8px;
  height: 160px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const MockupPlaceholder = styled.p`
  text-align: center;
  color: #6c757d;
  padding: 0 16px;
`;

const ChatInterface = styled.div`
  background-color: #121212;
  border-radius: 8px;
  padding: 16px;
  box-shadow: inset 0 2px 10px rgba(0, 0, 0, 0.3);
`;

const ChatHeader = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 16px;
`;

const ChatContent = styled.div`
  background-color: #2a2a2a;
  border-radius: 8px;
  padding: 16px;
`;

const UserMessage = styled.div`
  display: flex;
  margin-bottom: 12px;
`;

const UserMessageBubble = styled.div`
  background-color: #3a3a3a;
  border-radius: 8px;
  padding: 8px 12px;
  color: #f1f1f1;
  font-size: 0.9rem;
  max-width: 80%;
`;

const BotMessage = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-bottom: 12px;
`;

const BotMessageBubble = styled.div`
  background-color: #143a6f;
  border-radius: 8px;
  padding: 8px 12px;
  color: #f1f1f1;
  font-size: 0.9rem;
  max-width: 80%;
`;

const ProjectVision = styled.div`
  background-color: #282a36;
  border-radius: 8px;
  padding: 24px;
  margin-top: 40px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
`;

const VisionTitle = styled.h3`
  font-size: 1.3rem;
  color: #ff79c6;
  margin-bottom: 16px;
`;

const VisionGridContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-top: 32px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const VisionCard = styled.div`
  background-color: #121212;
  border-radius: 8px;
  padding: 16px;
  text-align: center;
`;

const VisionIcon = styled.div`
  font-size: 1.5rem;
  color: #50fa7b;
  margin-bottom: 8px;
`;

const VisionCardTitle = styled.h4`
  font-weight: bold;
  margin-bottom: 8px;
`;

const VisionCardDescription = styled.p`
  font-size: 0.9rem;
`;

const Project2 = () => {
  return (
    <ProjectContainer>
      <ProjectHeader>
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
          <h3 className="text-xl font-bold mb-4">Key Features</h3>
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
      
      {/* Project Interface Mockup */}
      <ProjectMockup>
        <MockupTitle>Platform Interface</MockupTitle>
        
        <MockupGrid>
          <MockupCard>
            <MockupHeader>
              <MockupAvatar style={{ backgroundColor: '#50fa7b' }}>
                <i className="fas fa-user"></i>
              </MockupAvatar>
              <MockupUserName>Student Dashboard</MockupUserName>
            </MockupHeader>
            <MockupContent>
              <MockupPlaceholder>
                Course overview with AI-assisted study suggestions and progress tracking
              </MockupPlaceholder>
            </MockupContent>
          </MockupCard>
          
          <MockupCard>
            <MockupHeader>
              <MockupAvatar style={{ backgroundColor: '#4d4dff' }}>
                <i className="fas fa-users"></i>
              </MockupAvatar>
              <MockupUserName>Study Group Chat</MockupUserName>
            </MockupHeader>
            <MockupContent>
              <MockupPlaceholder>
                Real-time study group discussions with shared note-taking and AI tutoring
              </MockupPlaceholder>
            </MockupContent>
          </MockupCard>
        </MockupGrid>
        
        <ChatInterface>
          <ChatHeader>
            <MockupAvatar style={{ backgroundColor: '#bd93f9' }}>
              <i className="fas fa-robot"></i>
            </MockupAvatar>
            <MockupUserName>AI Learning Assistant</MockupUserName>
          </ChatHeader>
          
          <ChatContent>
            <UserMessage>
              <UserMessageBubble>
                Can you help me understand the concept of quantum entanglement?
              </UserMessageBubble>
            </UserMessage>
            
            <BotMessage>
              <BotMessageBubble>
                Quantum entanglement is a physical phenomenon where pairs of particles remain connected 
                so that actions performed on one affect the other, regardless of distance. Would you like 
                me to provide some study materials or a simple experiment to illustrate this concept?
              </BotMessageBubble>
            </BotMessage>
          </ChatContent>
        </ChatInterface>
      </ProjectMockup>
      
      {/* Project Vision */}
      <ProjectVision>
        <VisionTitle>Project Vision</VisionTitle>
        <p>
          Zone AI aims to revolutionize how students interact with technology for educational purposes.
          By combining social networking with AI-powered study tools, the platform addresses common challenges 
          faced by students today: isolation in online learning, difficulty organizing study materials, 
          and the need for peer collaboration.
        </p>
        <p className="mt-4">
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
