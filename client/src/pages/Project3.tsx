import React, { useState, useEffect } from 'react';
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

const CodeSection = styled.div`
  background-color: var(--color-card-background);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 20px;
  margin: 30px 0;
  font-family: 'Courier New', monospace;
`;

const CodeTitle = styled.h4`
  font-size: 1.1rem;
  color: var(--color-heading);
  margin-bottom: 15px;
  font-family: 'Nunito Sans', sans-serif;
`;

const CodeBlock = styled.pre`
  background-color: #1e1e1e;
  color: #d4d4d4;
  padding: 15px;
  border-radius: 6px;
  overflow-x: auto;
  font-size: 14px;
  line-height: 1.4;

  @media (max-width: 768px) {
    font-size: 12px;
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

const ProgressColumn = styled.div``;

const ProgressItem = styled.div<{ $completed?: boolean }>`
  padding: 12px 0;
  border-bottom: 1px solid var(--color-border);
  color: ${props => props.$completed ? 'var(--color-text)' : 'var(--color-text-light)'};

  &:before {
    content: '${props => props.$completed ? '✓' : '→'}';
    color: ${props => props.$completed ? 'var(--color-primary)' : 'var(--color-text-light)'};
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

const StatusIndicator = styled.span`
  display: inline-block;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
  margin-left: 8px;

  &.implemented {
    background-color: #10b981;
    color: white;
  }

  &.in-progress {
    background-color: #f59e0b;
    color: white;
  }

  &.planned {
    background-color: #6b7280;
    color: white;
  }
`;

const Project3: React.FC = () => {
  return (
    <ProjectContainer>
      <ProjectHeader>
        <ProjectTitle>CycleCompass AI</ProjectTitle>
        <ProjectSubtitle>
          Intelligent AI-powered period tracking application with personalized predictions and comprehensive health analytics
        </ProjectSubtitle>
        <StatusBadge>Production Ready + Active Development</StatusBadge>
      </ProjectHeader>

      <ProjectContent>
        <ProjectDescription>
          <p>
            I designed and developed a sophisticated period tracking application that leverages artificial intelligence 
            to provide personalized cycle predictions, symptom analysis, and health insights. The app combines modern web technologies 
            with advanced ML algorithms to help users understand their menstrual health patterns and make informed decisions about their reproductive health.
          </p>
          <p>
            What started as a personal health tracking tool evolved into a full-featured application with AI-driven insights, 
            real-time predictions, and comprehensive data analytics. The app now serves as a complete reproductive health companion, 
            offering everything from basic cycle tracking to advanced AI-powered predictions and educational content.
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
              <strong>AI-Powered Predictions</strong> <StatusIndicator className="implemented">Implemented</StatusIndicator>
              <br />
              <span style={{ fontSize: '14px', color: 'var(--color-text-light)' }}>
                Machine learning algorithms for cycle predictions and pattern recognition
              </span>
            </FeatureItem>
            <FeatureItem>
              <strong>Comprehensive Tracking</strong> <StatusIndicator className="implemented">Implemented</StatusIndicator>
              <br />
              <span style={{ fontSize: '14px', color: 'var(--color-text-light)' }}>
                Multi-dimensional logging of periods, symptoms, mood, and lifestyle factors
              </span>
            </FeatureItem>
            <FeatureItem>
              <strong>Smart Onboarding</strong> <StatusIndicator className="implemented">Implemented</StatusIndicator>
              <br />
              <span style={{ fontSize: '14px', color: 'var(--color-text-light)' }}>
                Personalized setup process with AI-driven recommendations
              </span>
            </FeatureItem>
            <FeatureItem>
              <strong>Advanced Analytics</strong> <StatusIndicator className="implemented">Implemented</StatusIndicator>
              <br />
              <span style={{ fontSize: '14px', color: 'var(--color-text-light)' }}>
                Deep insights into health patterns and predictive analytics
              </span>
            </FeatureItem>
            <FeatureItem>
              <strong>AI Chat Interface</strong> <StatusIndicator className="in-progress">In Progress</StatusIndicator>
              <br />
              <span style={{ fontSize: '14px', color: 'var(--color-text-light)' }}>
                Conversational AI with context-aware responses
              </span>
            </FeatureItem>
            <FeatureItem>
              <strong>AI Assistant Agents</strong> <StatusIndicator className="planned">Planned</StatusIndicator>
              <br />
              <span style={{ fontSize: '14px', color: 'var(--color-text-light)' }}>
                Personalized health coach and specialized analysis agents
              </span>
            </FeatureItem>
          </FeatureList>
        </ProjectFeatures>
      </ProjectContent>

      <CodeSection>
        <CodeTitle>AI Prediction Engine Architecture</CodeTitle>
        <CodeBlock>
{`// Core AI analysis with optimized data access
async generatePrediction(userId: string): Promise<AIAnalysisOutput | null> {
  const startTime = Date.now();

  try {
    // Step 1: Get optimized data for AI analysis (minimal reads)
    const analysisInput = await databaseService.getDataForAIAnalysis(userId);
    if (!analysisInput) {
      console.warn(\`Insufficient data for AI analysis for user \${userId}\`);
      return null;
    }

    // Step 2: Run AI analysis with cached model parameters
    const analysisOutput = await this.runAIAnalysis(analysisInput);

    // Step 3: Process results in batch (single write operation)
    await databaseService.processAIAnalysis(analysisOutput, userId);

    const responseTime = Date.now() - startTime;
    console.log(\`AI analysis completed for user \${userId} in \${responseTime}ms\`);

    return analysisOutput;
  } catch (error) {
    console.error(\`AI analysis failed for user \${userId}:\`, error);
    return null;
  }
}`}
        </CodeBlock>
      </CodeSection>

      <ProgressSection>
        <SectionTitle>Development Progress</SectionTitle>
        <ProgressGrid>
          <ProgressColumn>
            <h4 style={{ color: 'var(--color-heading)', marginBottom: '15px' }}>Completed Features</h4>
            <ProgressItem $completed={true}>Core tracking system with real-time calendar</ProgressItem>
            <ProgressItem $completed={true}>Database optimization with custom Firestore indexes</ProgressItem>
            <ProgressItem $completed={true}>Privacy-first architecture with data separation</ProgressItem>
            <ProgressItem $completed={true}>AI prediction framework</ProgressItem>
            <ProgressItem $completed={true}>User authentication and intelligent onboarding</ProgressItem>
            <ProgressItem $completed={true}>Advanced analytics and pattern recognition</ProgressItem>
            <ProgressItem $completed={true}>Real-time data synchronization</ProgressItem>
          </ProgressColumn>

          <ProgressColumn>
            <h4 style={{ color: 'var(--color-heading)', marginBottom: '15px' }}>In Progress</h4>
            <ProgressItem>AI Chat Interface for health queries</ProgressItem>
            <ProgressItem>Enhanced ML Models for improved accuracy</ProgressItem>
            <ProgressItem>Advanced data visualization</ProgressItem>
            <ProgressItem>Adaptive UI with user behavior learning</ProgressItem>
          </ProgressColumn>

          <ProgressColumn>
            <h4 style={{ color: 'var(--color-heading)', marginBottom: '15px' }}>Planned Features</h4>
            <ProgressItem>AI Assistant Agents for health coaching</ProgressItem>
            <ProgressItem>Wearable Integration for real-time data</ProgressItem>
            <ProgressItem>Telemedicine Integration</ProgressItem>
            <ProgressItem>Research Platform for medical research</ProgressItem>
          </ProgressColumn>
        </ProgressGrid>
      </ProgressSection>

      <FeatureSection>
        <SectionTitle>Core Capabilities</SectionTitle>
        <FeatureGrid>
          <FeatureCard>
            <FeatureIcon>⟐</FeatureIcon>
            <FeatureTitle>AI Prediction Engine</FeatureTitle>
            <div style={{ color: 'var(--color-text)', fontSize: '14px', lineHeight: '1.5' }}>
              <ul style={{ listStyle: 'disc', paddingLeft: '20px', margin: 0 }}>
                <li><strong>Cycle Pattern Analysis:</strong> Advanced regularity detection and anomaly identification</li>
                <li><strong>Symptom Correlation:</strong> Pattern recognition linking symptoms to cycle phases</li>
                <li><strong>Personalized Models:</strong> User-specific AI parameters and prediction algorithms</li>
                <li><strong>Continuous Learning:</strong> Model updates based on prediction accuracy</li>
              </ul>
            </div>
          </FeatureCard>

          <FeatureCard>
            <FeatureIcon>⟐</FeatureIcon>
            <FeatureTitle>Performance Optimization</FeatureTitle>
            <div style={{ color: 'var(--color-text)', fontSize: '14px', lineHeight: '1.5' }}>
              <ul style={{ listStyle: 'disc', paddingLeft: '20px', margin: 0 }}>
                <li><strong>Database Optimization:</strong> Custom Firestore indexes for faster queries</li>
                <li><strong>Batch Operations:</strong> Efficient data processing with reduced operations</li>
                <li><strong>Intelligent Caching:</strong> Memory-based caching for frequently accessed data</li>
                <li><strong>Real-time Efficiency:</strong> Optimized subscriptions and data synchronization</li>
              </ul>
            </div>
          </FeatureCard>

          <FeatureCard>
            <FeatureIcon>⟐</FeatureIcon>
            <FeatureTitle>Privacy & Security</FeatureTitle>
            <div style={{ color: 'var(--color-text)', fontSize: '14px', lineHeight: '1.5' }}>
              <ul style={{ listStyle: 'disc', paddingLeft: '20px', margin: 0 }}>
                <li><strong>Data Separation:</strong> Personal information isolated from AI services</li>
                <li><strong>Encrypted Storage:</strong> All sensitive data encrypted at rest and in transit</li>
                <li><strong>Granular Permissions:</strong> User-controlled access to different data types</li>
                <li><strong>Compliance Ready:</strong> Designed to meet healthcare data protection standards</li>
              </ul>
            </div>
          </FeatureCard>
        </FeatureGrid>
      </FeatureSection>

      <FeatureSection>
        <SectionTitle>Most Impactful Next Steps</SectionTitle>
        <FeatureGrid>
          <FeatureCard>
            <FeatureIcon>⟐</FeatureIcon>
            <FeatureTitle>AI Chat Interface</FeatureTitle>
            <div style={{ color: 'var(--color-text)', fontSize: '14px', lineHeight: '1.5' }}>
              <ul style={{ listStyle: 'disc', paddingLeft: '20px', margin: 0 }}>
                <li><strong>Natural Language Processing:</strong> Conversational AI for health queries</li>
                <li><strong>Context-Aware Responses:</strong> AI that remembers conversation history</li>
                <li><strong>Multi-Modal Input:</strong> Support for text, voice, and image interactions</li>
                <li><strong>Real-time Assistance:</strong> Instant responses to health questions</li>
              </ul>
            </div>
          </FeatureCard>

          <FeatureCard>
            <FeatureIcon>⟐</FeatureIcon>
            <FeatureTitle>AI Assistant Agents</FeatureTitle>
            <div style={{ color: 'var(--color-text)', fontSize: '14px', lineHeight: '1.5' }}>
              <ul style={{ listStyle: 'disc', paddingLeft: '20px', margin: 0 }}>
                <li><strong>Personalized Health Coach:</strong> AI agent with specific personality and expertise</li>
                <li><strong>Symptom Analysis Specialist:</strong> Dedicated agent for pattern recognition</li>
                <li><strong>Lifestyle Optimization Coach:</strong> Agent focused on wellness and habits</li>
                <li><strong>Educational Content Curator:</strong> AI agent for personalized learning</li>
              </ul>
            </div>
          </FeatureCard>

          <FeatureCard>
            <FeatureIcon>⟐</FeatureIcon>
            <FeatureTitle>Advanced Integrations</FeatureTitle>
            <div style={{ color: 'var(--color-text)', fontSize: '14px', lineHeight: '1.5' }}>
              <ul style={{ listStyle: 'disc', paddingLeft: '20px', margin: 0 }}>
                <li><strong>Wearable Device Integration:</strong> Real-time data from fitness trackers</li>
                <li><strong>Telemedicine Integration:</strong> Seamless connection with healthcare providers</li>
                <li><strong>Research Platform:</strong> Anonymous data contribution to medical research</li>
                <li><strong>Health App Integration:</strong> Connection with Apple Health and Google Fit</li>
              </ul>
            </div>
          </FeatureCard>
        </FeatureGrid>
      </FeatureSection>
    </ProjectContainer>
  );
};

export default Project3;