import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import BackgroundPattern from '../components/BackgroundPattern';
import { useTheme } from '../contexts/ThemeContext';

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

const ButtonContainer = styled.div`
  display: flex;
  gap: 15px;
  justify-content: center;
  align-items: center;
  margin-top: 20px;
  position: relative;
  z-index: 2;

  @media (max-width: 640px) {
    flex-direction: column;
    gap: 10px;
  }
`;

const StatusBadge = styled.div`
  display: inline-block;
  background: linear-gradient(135deg, #f3e8ff 0%, #e9d5ff 100%);
  color: #7c3aed;
  padding: 12px 24px;
  border-radius: 25px;
  font-size: 16px;
  font-weight: 600;
  min-width: 140px;
  text-align: center;
  cursor: default;
  border: 1px solid rgba(124, 58, 237, 0.2);
  
  @media (prefers-color-scheme: dark) {
    background: linear-gradient(135deg, #2d1b69 0%, #4c1d95 100%);
    color: #c4b5fd;
    border: 1px solid rgba(196, 181, 253, 0.2);
  }

  .theme-dark &,
  [data-theme="dark"] & {
    background: linear-gradient(135deg, #2d1b69 0%, #4c1d95 100%) !important;
    color: #c4b5fd !important;
    border: 1px solid rgba(196, 181, 253, 0.2) !important;
  }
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

const CodeShowcaseContainer = styled.div`
  margin-top: 40px;
  background-color: var(--color-card);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: var(--shadow-medium);
  width: 100%;
  border: 1px solid var(--color-border);
`;

const CodeHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 20px;
  background-color: var(--color-border);
  border-bottom: 1px solid var(--color-border);
  min-height: 45px;
`;

const CodeFileName = styled.span`
  color: var(--color-text);
  font-family: 'Nunito Sans', sans-serif;
  font-weight: bold;
  font-size: 14px;
`;

const CodeContentContainer = styled.div`
  max-height: 500px;
  overflow-y: auto;
  padding: 5px;
  background-color: var(--color-background);
  
  &::-webkit-scrollbar {
    width: 10px;
  }
  
  &::-webkit-scrollbar-track {
    background: var(--color-accent);
  }
  
  &::-webkit-scrollbar-thumb {
    background: var(--color-border);
    border-radius: 5px;
  }
  
  &::-webkit-scrollbar-thumb:hover {
    background: var(--color-primary);
  }
`;

const CodeBlock = styled.pre`
  background-color: var(--color-code-bg);
  color: var(--color-text);
  padding: 15px;
  border-radius: 4px;
  overflow-x: auto;
  font-family: 'Courier New', monospace;
  font-size: 13px;
  line-height: 1.5;
  margin: 0;
  
  .comment {
    color: #6a737d;
  }
  
  .string {
    color: #e3116c;
  }
  
  .keyword {
    color: #0550ae;
  }
  
  .function {
    color: #6f42c1;
  }
  
  .class {
    color: #22863a;
  }
  
  .number {
    color: #005cc5;
  }
  
  .decorator {
    color: #6f42c1;
  }
  
  .builtin {
    color: #e36209;
  }
`;

const DownloadButton = styled.a`
  display: inline-block;
  background-color: var(--color-primary);
  color: var(--color-button-text);
  padding: 8px 15px;
  border-radius: 6px;
  text-decoration: none;
  font-size: 14px;
  transition: all 0.2s;
  font-family: 'Nunito Sans', sans-serif;
  font-weight: 600;
  
  &:hover {
    background-color: var(--color-primary-dark);
    transform: translateY(-2px);
  }
`;

const LiveDemoButton = styled.a`
  display: inline-block;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 12px 24px;
  border-radius: 25px;
  text-decoration: none;
  font-size: 16px;
  font-weight: 600;
  font-family: 'Nunito Sans', sans-serif;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
  min-width: 140px;
  text-align: center;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(102, 126, 234, 0.6);
    background: linear-gradient(135deg, #5a67d8 0%, #667eea 100%);
  }
`;

const ProgressSection = styled.div`
  margin: 40px 0;
  padding: 30px;
  background-color: var(--color-card-background);
  border: 1px solid var(--color-border);
  border-radius: 8px;
`;

const ProgressGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
  margin-top: 20px;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ProgressColumn = styled.div<{ $isDark?: boolean }>`
  padding: 20px;
  border-radius: 12px;
  background: ${props => props.$isDark 
    ? 'linear-gradient(135deg, #090040 0%, #B13BFF 100%)' 
    : 'linear-gradient(135deg, #F5EFFF 0%, #CDC1FF 100%)'
  };
  border: 1px solid var(--color-border);
  
  h4 {
    color: ${props => props.$isDark ? '#ffffff' : 'var(--color-heading)'} !important;
    font-weight: 600;
  }
`;

const ProgressItem = styled.div<{ $completed?: boolean; $isDark?: boolean }>`
  padding: 12px 0;
  border-bottom: 1px solid ${props => props.$isDark ? 'rgba(255,255,255,0.2)' : 'var(--color-border)'};
  color: ${props => props.$isDark 
    ? (props.$completed ? '#ffffff' : '#e5e5e5') 
    : (props.$completed ? 'var(--color-text)' : 'var(--color-text-light)')
  };

  &:before {
    content: '${props => props.$completed ? '✓' : '→'}';
    color: ${props => props.$isDark 
      ? (props.$completed ? '#ffffff' : '#e5e5e5') 
      : (props.$completed ? 'var(--color-primary)' : 'var(--color-text-light)')
    };
    font-weight: bold;
    margin-right: 10px;
  }

  &:last-child {
    border-bottom: none;
  }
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

const Project3: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  
  return (
    <ProjectContainer>
      <ProjectHeader>
        <BackgroundPattern />
        <ProjectTitle>CycleCompass AI</ProjectTitle>
        <ProjectSubtitle>
          Intelligent AI-powered period tracking application with personalized predictions and comprehensive health analytics
        </ProjectSubtitle>
        <ButtonContainer>
          <StatusBadge>Active Development</StatusBadge>
          <LiveDemoButton href="https://replit.com/@Tahazak/cycleCompass" target="_blank" rel="noopener noreferrer">
            View Live Demo
          </LiveDemoButton>
        </ButtonContainer>
      </ProjectHeader>

      <ProjectContent>
        <ProjectDescription>
          <p>
            I designed and developed a sophisticated <strong>period tracking application</strong> that leverages <strong>artificial intelligence</strong> 
            to provide <strong>personalized cycle predictions</strong>, <strong>symptom analysis</strong>, and <strong>health insights</strong>. The app combines <strong>modern web technologies</strong> 
            with <strong>advanced ML algorithms</strong> to help users understand their menstrual health patterns and make informed decisions about their reproductive health.
          </p>
          <p>
            What started as a <strong>personal health tracking tool</strong> evolved into a <strong>full-featured application</strong> with <strong>AI-driven insights</strong>, 
            <strong>real-time predictions</strong>, and <strong>comprehensive data analytics</strong>. The app now serves as a complete <strong>reproductive health companion</strong>.
          </p>

          <TechStackContainer>
            <TechTitle>Technology Stack</TechTitle>
            <TechTags>
              <TechTag>Next.js 15</TechTag>
              <TechTag>React 19</TechTag>
              <TechTag>TypeScript</TechTag>
              <TechTag>Firebase</TechTag>
              <TechTag>Firestore</TechTag>
              <TechTag>Tailwind CSS</TechTag>
              <TechTag>Radix UI</TechTag>
              <TechTag>Framer Motion</TechTag>
              <TechTag>TanStack Query</TechTag>
              <TechTag>Recharts</TechTag>
            </TechTags>
          </TechStackContainer>
        </ProjectDescription>

        <ProjectFeatures>
          <SectionTitle>Key Features</SectionTitle>
          <FeatureList>
            <FeatureItem>
              <strong>AI-Powered Predictions</strong> 
              <br />
              <span style={{ fontSize: '14px', color: 'var(--color-text-light)' }}>
                Machine learning algorithms for cycle predictions and pattern recognition
              </span>
            </FeatureItem>
            <FeatureItem>
              <strong>Comprehensive Tracking</strong> 
              <br />
              <span style={{ fontSize: '14px', color: 'var(--color-text-light)' }}>
                Multi-dimensional logging of periods, symptoms, mood, and lifestyle factors
              </span>
            </FeatureItem>
            <FeatureItem>
              <strong>Smart Onboarding</strong> 
              <br />
              <span style={{ fontSize: '14px', color: 'var(--color-text-light)' }}>
                Personalized setup process with AI-driven recommendations
              </span>
            </FeatureItem>
            <FeatureItem>
              <strong>Advanced Analytics</strong> 
              <br />
              <span style={{ fontSize: '14px', color: 'var(--color-text-light)' }}>
                Deep insights into health patterns and predictive analytics
              </span>
            </FeatureItem>
            <FeatureItem>
              <strong>AI Chat Interface</strong> 
              <br />
              <span style={{ fontSize: '14px', color: 'var(--color-text-light)' }}>
                Conversational AI with context-aware responses
              </span>
            </FeatureItem>
           
          </FeatureList>
        </ProjectFeatures>
      </ProjectContent>

      <CodeShowcaseContainer>
        <CodeHeader>
          <CodeFileName>database-service.ts</CodeFileName>
          <DownloadButton href="#" download="database-service.ts">
            Download
          </DownloadButton>
        </CodeHeader>
        <CodeContentContainer>
          <CodeBlock>
{`// Optimized database operations with intelligent caching
export class DatabaseService {
  private cache = new Map<string, { data: any; timestamp: number }>();
  private readonly CACHE_TTL = 10 * 60 * 1000; // 10 minutes

  async getDataForAIAnalysis(userId: string): Promise<AIAnalysisInput | null> {
    // Step 1: Get user's AI model parameters (cached)
    const modelParameters = await this.getAIModel(userId);
    if (!modelParameters) {
      console.warn(\`No AI model found for user \${userId}\`);
      return null;
    }

    // Step 2: Get recent cycles (last 3 cycles max for efficiency)
    const cycleData = await this.getCyclesForAI(userId, 3);
    if (cycleData.length === 0) {
      console.warn(\`No cycle data found for user \${userId}\`);
      return null;
    }

    // Step 3: Get current cycle daily logs
    const currentCycle = cycleData[0];
    const dailyLogs = await this.getDailyLogsForAI(
      userId,
      currentCycle.startDate,
      new Date()
    );

    return {
      userId,
      cycleData,
      dailyLogs,
      modelParameters,
      timeRange: [currentCycle.startDate, new Date()]
    };
  }

  private getCached<T>(key: string): T | null {
    const cached = this.cache.get(key);
    if (cached && Date.now() - cached.timestamp < this.CACHE_TTL) {
      return cached.data;
    }
    return null;
  }
}`}
          </CodeBlock>
        </CodeContentContainer>
      </CodeShowcaseContainer>

      <ProgressSection>
        <SectionTitle>Development Progress</SectionTitle>
        <ProgressGrid>
          <ProgressColumn $isDark={isDark}>
            <h4 style={{ color: 'var(--color-heading)', marginBottom: '15px' }}>Completed Features</h4>
            <ProgressItem $completed={true} $isDark={isDark}>Core tracking system with real-time calendar</ProgressItem>
            <ProgressItem $completed={true} $isDark={isDark}>Database optimization with custom Firestore indexes</ProgressItem>
            <ProgressItem $completed={true} $isDark={isDark}>Privacy-first architecture with data separation</ProgressItem>
            <ProgressItem $completed={true} $isDark={isDark}>AI prediction framework</ProgressItem>
            <ProgressItem $completed={true} $isDark={isDark}>User authentication and intelligent onboarding</ProgressItem>
            <ProgressItem $completed={true} $isDark={isDark}>Advanced analytics and pattern recognition</ProgressItem>
            <ProgressItem $completed={true} $isDark={isDark}>Real-time data synchronization</ProgressItem>
          </ProgressColumn>

          <ProgressColumn $isDark={isDark}>
            <h4 style={{ color: 'var(--color-heading)', marginBottom: '15px' }}>In Progress</h4>
            <ProgressItem $isDark={isDark}>AI Chat Interface for health queries</ProgressItem>
            <ProgressItem $isDark={isDark}>Enhanced ML Models for improved accuracy</ProgressItem>
            <ProgressItem $isDark={isDark}>Advanced data visualization</ProgressItem>
            <ProgressItem $isDark={isDark}>Adaptive UI with user behavior learning</ProgressItem>
          </ProgressColumn>

          <ProgressColumn $isDark={isDark}>
            <h4 style={{ color: 'var(--color-heading)', marginBottom: '15px' }}>Planned Features</h4>
            <ProgressItem $isDark={isDark}>AI Assistant Agents for health coaching</ProgressItem>
            <ProgressItem $isDark={isDark}>Wearable Integration for real-time data</ProgressItem>
            <ProgressItem $isDark={isDark}>Telemedicine Integration</ProgressItem>
            <ProgressItem $isDark={isDark}>Research Platform for medical research</ProgressItem>
          </ProgressColumn>
        </ProgressGrid>
      </ProgressSection>

    </ProjectContainer>
  );
};

export default Project3;