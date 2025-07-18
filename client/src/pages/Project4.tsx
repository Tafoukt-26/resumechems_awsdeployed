import React from 'react';
import styled from 'styled-components';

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
  text-align: center;
  margin-bottom: 60px;
  padding-bottom: 40px;
  border-bottom: 1px solid var(--color-border);
`;

const ProjectTitle = styled.h1`
  font-size: 2.5rem;
  color: var(--color-heading);
  margin-bottom: 16px;
  font-family: 'Playfair Display', serif;
`;

const ProjectSubtitle = styled.p`
  font-size: 1.2rem;
  color: var(--color-text-light);
  font-family: 'Nunito Sans', sans-serif;
  max-width: 800px;
  margin: 0 auto 20px;
  line-height: 1.6;
`;

const StatusBadge = styled.div`
  display: inline-block;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 600;
  margin-top: 16px;
`;

const ProjectContent = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 40px;
  margin-bottom: 50px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 30px;
  }
`;

const ProjectDescription = styled.div`
  color: var(--color-text);
  line-height: 1.7;
  
  p {
    margin-bottom: 20px;
    font-family: 'Nunito Sans', sans-serif;
  }
`;

const ProjectFeatures = styled.div`
  color: var(--color-text);
  font-family: 'Nunito Sans', sans-serif;
`;

const SectionTitle = styled.h3`
  font-size: 1.4rem;
  color: var(--color-heading);
  margin-bottom: 20px;
  font-family: 'Playfair Display', serif;
  font-weight: 600;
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
    color: var(--color-primary);
    font-weight: bold;
    position: absolute;
    left: 0;
    font-size: 1.2em;
  }
`;

const TechStackContainer = styled.div`
  margin-top: 40px;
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

const EnhancedTechTag = styled.span`
  padding: 10px 16px;
  font-size: 14px;
  font-weight: 600;
  background: linear-gradient(135deg, var(--color-primary) 0%, #764ba2 100%);
  color: var(--color-button-text);
  border-radius: 15px;
  transform: scale(1.05);
  box-shadow: 0 2px 8px rgba(0,0,0,0.15);
  transition: all 0.3s ease;
  cursor: pointer;
  
  &:hover {
    background: linear-gradient(135deg, #c8a2c8 0%, #dcc0dc 100%);
    transform: scale(1.1) translateY(-2px);
    box-shadow: 0 6px 16px rgba(200, 162, 200, 0.4);
  }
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

const FeatureSection = styled.div`
  margin: 40px 0;
  padding: 30px;
  background-color: var(--color-card-background);
  border: 1px solid var(--color-border);
  border-radius: 8px;
`;

const FeatureGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
  margin-top: 20px;
`;

const FeatureCard = styled.div`
  padding: 20px;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background-color: var(--color-background);
`;

const FeatureIcon = styled.div`
  font-size: 2rem;
  margin-bottom: 15px;
  color: var(--color-primary);
`;

const FeatureTitle = styled.h4`
  font-size: 1.1rem;
  color: var(--color-heading);
  margin-bottom: 10px;
  font-family: 'Playfair Display', serif;
`;

const FeatureDescription = styled.p`
  color: var(--color-text);
  font-size: 14px;
  line-height: 1.5;
`;

const Project4: React.FC = () => {
  return (
    <ProjectContainer>
      <ProjectHeader>
        <ProjectTitle>MediTrack</ProjectTitle>
        <ProjectSubtitle>
          Healthcare Analytics Platform for disease tracking, visualization, and real-time insights for medical professionals
        </ProjectSubtitle>
        <StatusBadge>Actively in Development</StatusBadge>
      </ProjectHeader>
      <ProjectContent>
        <ProjectDescription>
          <p>
            I designed and built a <strong>healthcare analytics platform</strong> that helps medical professionals 
            monitor disease trends, manage patient data, and generate reports for better decision-making. 
            The platform features a modern interface with <strong>enterprise-grade security</strong> and <strong>real-time data updates</strong>.
          </p>
          <p>
            What started as a personal project to solve healthcare data challenges evolved into a <strong>production-ready solution</strong> supporting multiple languages and healthcare facilities simultaneously.
          </p>
          
          <TechStackContainer>
            <TechTitle>Technology Stack</TechTitle>
            <TechTags>
              <TechTag>React.js</TechTag>
              <TechTag>TypeScript</TechTag>
              <TechTag>Firebase</TechTag>
              <TechTag>Express.js</TechTag>
              <TechTag>Tailwind CSS</TechTag>
              <TechTag>shadcn/ui</TechTag>
              <TechTag>Chart.js</TechTag>
              <TechTag>Recharts</TechTag>
              <TechTag>Firestore</TechTag>
            </TechTags>
          </TechStackContainer>
        </ProjectDescription>

        <ProjectFeatures>
          <SectionTitle>Key Features</SectionTitle>
          <FeatureList>
            <FeatureItem>Secure Firebase authentication with hospital-based user management</FeatureItem>
            <FeatureItem>Firebase Firestore real-time database powering live analytics </FeatureItem>
            <FeatureItem>Robust NoSQL database with real-time capabilities</FeatureItem>
            <FeatureItem>Advanced reporting with customizable time periods and chart types</FeatureItem>
            <FeatureItem>Complete English/French bilingual support</FeatureItem>
            <FeatureItem>Responsive design with professional healthcare aesthetics</FeatureItem>
            
          </FeatureList>
        </ProjectFeatures>
      </ProjectContent>
      
    </ProjectContainer>
  );
};

export default Project4;