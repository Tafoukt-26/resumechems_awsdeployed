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

const TechStack = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 20px 0;
`;

const TechTag = styled.span`
  background-color: var(--color-primary);
  color: var(--color-button-text);
  padding: 6px 12px;
  border-radius: 15px;
  font-size: 12px;
  font-weight: 500;
`;

const MetricsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 15px;
  margin: 30px 0;
`;

const MetricCard = styled.div`
  background-color: var(--color-card-background);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 15px;
  text-align: center;
`;

const MetricValue = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--color-primary);
  margin-bottom: 6px;
  font-family: 'Playfair Display', serif;
`;

const MetricLabel = styled.div`
  font-size: 12px;
  color: var(--color-text-light);
  font-weight: 500;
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
            I designed and built a comprehensive healthcare analytics platform that enables medical professionals 
            to monitor disease trends, manage patient data, and generate reports for informed decision-making. 
            The platform features a modern interface with enterprise-grade security and real-time data synchronization.
          </p>
          <p>
            What started as a personal project to address healthcare data management challenges has evolved into 
            a production-ready solution supporting multilingual environments and scaling to serve multiple 
            healthcare facilities simultaneously.
          </p>
          
          <div style={{ 
            marginTop: '30px', 
            padding: '25px', 
            backgroundColor: 'var(--color-card-background)', 
            borderRadius: '12px', 
            border: '2px solid var(--color-primary)', 
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)' 
          }}>
            <SectionTitle style={{ 
              textAlign: 'center', 
              marginBottom: '20px', 
              fontSize: '1.6rem',
              color: 'var(--color-primary)',
              fontWeight: '700'
            }}>
              Technology Stack
            </SectionTitle>
            <TechStack style={{ justifyContent: 'center', gap: '12px' }}>
              <TechTag style={{ 
                padding: '10px 16px', 
                fontSize: '14px', 
                fontWeight: '600',
                background: 'linear-gradient(135deg, var(--color-primary) 0%, #764ba2 100%)',
                transform: 'scale(1.05)',
                boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
              }}>React.js</TechTag>
              <TechTag style={{ 
                padding: '10px 16px', 
                fontSize: '14px', 
                fontWeight: '600',
                background: 'linear-gradient(135deg, var(--color-primary) 0%, #764ba2 100%)',
                transform: 'scale(1.05)',
                boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
              }}>TypeScript</TechTag>
              <TechTag style={{ 
                padding: '10px 16px', 
                fontSize: '14px', 
                fontWeight: '600',
                background: 'linear-gradient(135deg, var(--color-primary) 0%, #764ba2 100%)',
                transform: 'scale(1.05)',
                boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
              }}>Firebase</TechTag>
              <TechTag style={{ 
                padding: '10px 16px', 
                fontSize: '14px', 
                fontWeight: '600',
                background: 'linear-gradient(135deg, var(--color-primary) 0%, #764ba2 100%)',
                transform: 'scale(1.05)',
                boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
              }}>Express.js</TechTag>
              <TechTag style={{ 
                padding: '10px 16px', 
                fontSize: '14px', 
                fontWeight: '600',
                background: 'linear-gradient(135deg, var(--color-primary) 0%, #764ba2 100%)',
                transform: 'scale(1.05)',
                boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
              }}>Tailwind CSS</TechTag>
              <TechTag style={{ 
                padding: '10px 16px', 
                fontSize: '14px', 
                fontWeight: '600',
                background: 'linear-gradient(135deg, var(--color-primary) 0%, #764ba2 100%)',
                transform: 'scale(1.05)',
                boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
              }}>shadcn/ui</TechTag>
              <TechTag style={{ 
                padding: '10px 16px', 
                fontSize: '14px', 
                fontWeight: '600',
                background: 'linear-gradient(135deg, var(--color-primary) 0%, #764ba2 100%)',
                transform: 'scale(1.05)',
                boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
              }}>Chart.js</TechTag>
              <TechTag style={{ 
                padding: '10px 16px', 
                fontSize: '14px', 
                fontWeight: '600',
                background: 'linear-gradient(135deg, var(--color-primary) 0%, #764ba2 100%)',
                transform: 'scale(1.05)',
                boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
              }}>Recharts</TechTag>
              <TechTag style={{ 
                padding: '10px 16px', 
                fontSize: '14px', 
                fontWeight: '600',
                background: 'linear-gradient(135deg, var(--color-primary) 0%, #764ba2 100%)',
                transform: 'scale(1.05)',
                boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
              }}>Firestore</TechTag>
            </TechStack>
          </div>
        </ProjectDescription>

        <ProjectFeatures>
          <SectionTitle>Key Features</SectionTitle>
          <FeatureList>
            <FeatureItem>Secure Firebase authentication with hospital-based user management</FeatureItem>
            <FeatureItem>Real-time analytics tracking 9+ diseases simultaneously</FeatureItem>
            <FeatureItem>Robust NoSQL database with real-time capabilities</FeatureItem>
            <FeatureItem>Advanced reporting with customizable time periods and chart types</FeatureItem>
            <FeatureItem>Complete English/French bilingual support</FeatureItem>
            <FeatureItem>Responsive design with professional healthcare aesthetics</FeatureItem>
            <FeatureItem>Cloud infrastructure with global CDN distribution</FeatureItem>
            <FeatureItem>Comprehensive CRUD operations for disease management</FeatureItem>
          </FeatureList>
        </ProjectFeatures>
      </ProjectContent>
      <MetricsGrid>
        <MetricCard>
          <MetricValue>9+</MetricValue>
          <MetricLabel>Diseases Tracked</MetricLabel>
        </MetricCard>
        <MetricCard>
          <MetricValue>2</MetricValue>
          <MetricLabel>Languages Supported</MetricLabel>
        </MetricCard>
        <MetricCard>
          <MetricValue>100%</MetricValue>
          <MetricLabel>Real-time Sync</MetricLabel>
        </MetricCard>
      </MetricsGrid>
      <FeatureSection>
        <SectionTitle>Core Capabilities</SectionTitle>
        <FeatureGrid>
          <FeatureCard>
            <FeatureIcon>⟐</FeatureIcon>
            <FeatureTitle>Real-time Firebase Synchronization</FeatureTitle>
            <div style={{ color: 'var(--color-text)', fontSize: '14px', lineHeight: '1.5' }}>
              Live data updates across all components
              <ul style={{ listStyle: 'disc', paddingLeft: '20px', margin: '10px 0 0 0' }}>
                <li>Instant case tracking and weekly summaries</li>
                <li>Automated color-coded legend updates</li>
                <li>Live timestamp tracking without page refresh</li>
                <li>Real-time historical data synchronization</li>
              </ul>
            </div>
          </FeatureCard>
          
          <FeatureCard>
            <FeatureIcon>⟐</FeatureIcon>
            <FeatureTitle>Advanced Reporting</FeatureTitle>
            <div style={{ color: 'var(--color-text)', fontSize: '14px', lineHeight: '1.5' }}>
              <ul style={{ listStyle: 'disc', paddingLeft: '20px', margin: 0 }}>
                <li><strong>Statistical Dashboard:</strong> Customizable filters and comprehensive data views</li>
                <li><strong>Trend Analysis:</strong> Advanced pattern recognition and historical comparisons</li>
                <li><strong>PDF Export:</strong> Professional report generation for healthcare providers</li>
                <li><strong>Month-over-Month Comparisons:</strong> Track changes and improvements over time</li>
              </ul>
            </div>
          </FeatureCard>
          
          <FeatureCard>
            <FeatureIcon>⟐</FeatureIcon>
            <FeatureTitle>Security & Access</FeatureTitle>
            <FeatureDescription>
              Enterprise-grade Firebase authentication, protected routes with session persistence, 
              multi-user support with role-based access control.
            </FeatureDescription>
          </FeatureCard>
        </FeatureGrid>
      </FeatureSection>
      <FeatureSection>
        <SectionTitle>Most Impactful Next Steps</SectionTitle>
        <p style={{ color: 'var(--color-text)', marginBottom: '20px', lineHeight: '1.6' }}>
          For immediate portfolio enhancement, the following features are prioritized to demonstrate advanced healthcare development skills:
        </p>
        <FeatureGrid>
          <FeatureCard>
            <FeatureIcon>⟐</FeatureIcon>
            <FeatureTitle>Geographic Mapping</FeatureTitle>
            <FeatureDescription>
              Visual disease outbreak mapping with GIS integration. Interactive maps showing disease distribution patterns 
              across regions with heat maps and cluster analysis for epidemiological insights.
            </FeatureDescription>
          </FeatureCard>
          
          <FeatureCard>
            <FeatureIcon>⟐</FeatureIcon>
            <FeatureTitle>Role-based Access</FeatureTitle>
            <FeatureDescription>
              Enterprise security with granular permissions for doctors, administrators, and public health officials. 
              Demonstrates understanding of healthcare data privacy and organizational hierarchies.
            </FeatureDescription>
          </FeatureCard>
          
          <FeatureCard>
            <FeatureIcon>⟐</FeatureIcon>
            <FeatureTitle>Advanced PDF Reports</FeatureTitle>
            <FeatureDescription>
              Professional epidemiological reports with statistical analysis, trend predictions, and 
              regulatory compliance formatting. Automated report generation with custom branding and data visualizations.
            </FeatureDescription>
          </FeatureCard>
        </FeatureGrid>
      </FeatureSection>
    </ProjectContainer>
  );
};

export default Project4;