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
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin: 40px 0;
`;

const MetricCard = styled.div`
  background-color: var(--color-card-background);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 20px;
  text-align: center;
`;

const MetricValue = styled.div`
  font-size: 2rem;
  font-weight: 700;
  color: var(--color-primary);
  margin-bottom: 8px;
  font-family: 'Playfair Display', serif;
`;

const MetricLabel = styled.div`
  font-size: 14px;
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
          
          <SectionTitle>Technology Stack</SectionTitle>
          <TechStack>
            <TechTag>React.js</TechTag>
            <TechTag>TypeScript</TechTag>
            <TechTag>Firebase</TechTag>
            <TechTag>Express.js</TechTag>
            <TechTag>Tailwind CSS</TechTag>
            <TechTag>shadcn/ui</TechTag>
            <TechTag>Chart.js</TechTag>
            <TechTag>Recharts</TechTag>
            <TechTag>Firestore</TechTag>
          </TechStack>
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
        <MetricCard>
          <MetricValue>Enterprise</MetricValue>
          <MetricLabel>Security Grade</MetricLabel>
        </MetricCard>
      </MetricsGrid>
      <FeatureSection>
        <SectionTitle>Core Capabilities</SectionTitle>
        <FeatureGrid>
          <FeatureCard>
            <FeatureIcon>⟐</FeatureIcon>
            <FeatureTitle>Firebase Firestore Real-Time Features</FeatureTitle>
            <div style={{ color: 'var(--color-text)', fontSize: '14px', lineHeight: '1.5' }}>
              <ul style={{ listStyle: 'disc', paddingLeft: '20px', margin: 0 }}>
                <li>Firebase Firestore real-time synchronization powering instant data updates</li>
                <li>Live Firebase listeners for disease tracking</li>
                <li>Firestore subscriptions automatically updating weekly summary cards</li>
                <li>Real-time case count synchronization for the color-coded legend</li>
                <li>Firebase-powered granular weekly data points for historical analysis</li>
                <li>Firestore real-time listeners providing automated timestamp tracking</li>
                <li>Firebase Firestore's real-time database capabilities for live updates without page refresh</li>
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
      <div style={{ marginTop: '40px', padding: '20px', backgroundColor: 'var(--color-card-background)', borderRadius: '8px', border: '1px solid var(--color-border)' }}>
        <SectionTitle>Technical Highlights</SectionTitle>
        <FeatureList>
          <FeatureItem><strong>Database Architecture:</strong> Optimized Firestore collections for users, diseases, data entries, and categories</FeatureItem>
          <FeatureItem><strong>Real-time Synchronization:</strong> Live data updates without page refresh across all connected users</FeatureItem>
          <FeatureItem><strong>International Support:</strong> Dynamic language switching with persistent preferences and localized medical terminology</FeatureItem>
          <FeatureItem><strong>Healthcare Compliance:</strong> Production-ready security practices with data validation and integrity checks</FeatureItem>
        </FeatureList>
      </div>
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
            <FeatureTitle>Alert System</FeatureTitle>
            <FeatureDescription>
              Real-time notifications for disease threshold breaches and outbreak detection. Automated alerts 
              for healthcare professionals with customizable severity levels and escalation protocols.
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
            <FeatureTitle>Mobile Responsive Improvements</FeatureTitle>
            <FeatureDescription>
              Enhanced mobile interface with touch-optimized charts and offline data entry capabilities. 
              Progressive Web App features for field healthcare workers in remote locations.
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