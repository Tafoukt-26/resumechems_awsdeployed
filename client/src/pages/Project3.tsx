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

const EnhancedTechTag = styled.span`
  display: inline-block;
  background: linear-gradient(135deg, #8B5CF6 0%, #A855F7 50%, #C084FC 100%);
  color: white;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 600;
  margin: 4px;
  transition: all 0.3s ease;
  box-shadow: 0 2px 4px rgba(139, 92, 246, 0.2);
  
  &:hover {
    background: linear-gradient(135deg, #C4B5FD 0%, #DDD6FE 50%, #E9D5FF 100%);
    color: #6B21A8;
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(139, 92, 246, 0.3);
  }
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

const ProgressSection = styled.div`
  margin: 40px 0;
  padding: 30px;
  background-color: var(--color-card-background);
  border: 1px solid var(--color-border);
  border-radius: 8px;
`;

const ProgressGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
  margin-top: 20px;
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

const Project3: React.FC = () => {
  return (
    <ProjectContainer>
      <ProjectHeader>
        <ProjectTitle>CycleCompass AI</ProjectTitle>
        <ProjectSubtitle>
          Intelligent Period Tracking Application with AI-powered predictions and comprehensive health analytics
        </ProjectSubtitle>
        <StatusBadge>Actively in Development</StatusBadge>
      </ProjectHeader>
      <ProjectContent>
        <ProjectDescription>
          <p>
            I'm designing and building an <strong>AI-powered period tracking app</strong> that will use <strong>machine learning</strong> to provide 
            <strong>personalized cycle predictions</strong>, <strong>symptom analysis</strong>, and <strong>health insights</strong>. The app combines modern web 
            technologies with <strong>custom AI algorithms</strong> to help users understand their menstrual health patterns.
          </p>
          <p>
            What started as a <strong>personal project</strong> is currently evolving by incorporating <strong>latest research</strong> to make it as 
            <strong>personalized as possible</strong>.
          </p>
          
          <TechStack>
            <TechTitle>Technology Stack</TechTitle>
            <TechTags>
              <TechTag>Next.js 15</TechTag>
              <TechTag>React 19</TechTag>
              <TechTag>TypeScript</TechTag>
              <TechTag>Tailwind CSS</TechTag>
              <TechTag>Radix UI</TechTag>
              <TechTag>Framer Motion</TechTag>
              <TechTag>Firebase</TechTag>
              <TechTag>Custom ML</TechTag>
              <TechTag>TanStack Query</TechTag>
              <TechTag>Recharts</TechTag>
            </TechTags>
          </TechStack>
        </ProjectDescription>

        <ProjectFeatures>
          <SectionTitle>Key Features</SectionTitle>
          <FeatureList>
            <FeatureItem>AI-Powered cycle predictions with 87% target accuracy</FeatureItem>
            <FeatureItem>Comprehensive multi-dimensional health tracking</FeatureItem>
            <FeatureItem>Privacy-first architecture with data separation</FeatureItem>
            <FeatureItem>60-70% faster queries through optimization</FeatureItem>
            <FeatureItem>Real-time interactive calendar interface</FeatureItem>
            <FeatureItem>Advanced pattern recognition and analytics</FeatureItem>
            <FeatureItem>Personalized health insights and recommendations</FeatureItem>
            <FeatureItem>Cost-efficient database operations (50-80% reduction)</FeatureItem>
          </FeatureList>
        </ProjectFeatures>
      </ProjectContent>
      <MetricsGrid>
        <MetricCard>
          <MetricValue>87%</MetricValue>
          <MetricLabel>Target Prediction Accuracy</MetricLabel>
        </MetricCard>
        <MetricCard>
          <MetricValue>60-70%</MetricValue>
          <MetricLabel>Query Performance Improvement</MetricLabel>
        </MetricCard>
        <MetricCard>
          <MetricValue>50-80%</MetricValue>
          <MetricLabel>Database Cost Reduction</MetricLabel>
        </MetricCard>
        <MetricCard>
          <MetricValue>60%</MetricValue>
          <MetricLabel>Project Completion</MetricLabel>
        </MetricCard>
      </MetricsGrid>
      <CodeSection>
        <CodeTitle>AI Prediction Engine</CodeTitle>
        <CodeBlock>{`async generatePrediction(userId: string): Promise<AIAnalysisOutput | null> {
  try {
    // Optimized data access - minimal database reads
    const analysisInput = await databaseService.getDataForAIAnalysis(userId);
    if (!analysisInput) return null;

    // Run ML analysis with cached model parameters
    const analysisOutput = await this.runAIAnalysis(analysisInput);
    
    // Batch processing - single write operation
    await databaseService.processAIAnalysis(analysisOutput, userId);
    
    return analysisOutput;
  } catch (error) {
    console.error(\`AI analysis failed:\`, error);
    return null;
  }
}`}</CodeBlock>
      </CodeSection>
      <CodeSection>
        <CodeTitle>Advanced Pattern Recognition</CodeTitle>
        <CodeBlock>{`private analyzeCyclePatterns(cycles: Cycle[], model: AIModel) {
  const lengths = cycles.map(c => c.length);
  const averageLength = lengths.reduce((sum, len) => sum + len, 0) / lengths.length;
  const variance = this.calculateVariance(lengths, averageLength);
  const regularity = Math.max(0, 1 - (variance / (averageLength * averageLength)));

  // Advanced trend detection and anomaly identification
  const trend = this.detectCycleTrend(cycles.slice(0, 3));
  const anomalies = this.detectCycleAnomalies(cycles, model);

  return { averageLength, regularity, trend, anomalies };
}`}</CodeBlock>
      </CodeSection>
      <ProgressSection>
        <SectionTitle>Development Progress</SectionTitle>
        <ProgressGrid>
          <ProgressColumn>
            <h4 style={{ color: 'var(--color-heading)', marginBottom: '15px' }}>Completed Features</h4>
            <ProgressItem $completed={true}>Core tracking system with real-time calendar</ProgressItem>
            <ProgressItem $completed={true}>Database optimization with custom Firestore indexes</ProgressItem>
            <ProgressItem $completed={true}>Privacy-first architecture with data separation</ProgressItem>
            <ProgressItem $completed={true}>Basic AI prediction framework</ProgressItem>
            <ProgressItem $completed={true}>User authentication and onboarding</ProgressItem>
          </ProgressColumn>
          
          <ProgressColumn>
            <h4 style={{ color: 'var(--color-heading)', marginBottom: '15px' }}>In Progress</h4>
            <ProgressItem>AI Chat Interface for health queries</ProgressItem>
            <ProgressItem>Enhanced ML Models for 87% accuracy</ProgressItem>
            <ProgressItem>Advanced Analytics and trend visualization</ProgressItem>
            <ProgressItem>Adaptive UI with user behavior learning</ProgressItem>
          </ProgressColumn>
        </ProgressGrid>
        
        <div style={{ marginTop: '30px' }}>
          <h4 style={{ color: 'var(--color-heading)', marginBottom: '15px' }}>Planned Features</h4>
          <ProgressItem>AI Assistant Agents for specialized health coaching</ProgressItem>
          <ProgressItem>Wearable Integration for real-time data collection</ProgressItem>
          <ProgressItem>Telemedicine Integration with healthcare providers</ProgressItem>
          <ProgressItem>Research Platform for anonymous medical research</ProgressItem>
        </div>
      </ProgressSection>
      <div style={{ marginTop: '40px', padding: '20px', backgroundColor: 'var(--color-card-background)', borderRadius: '8px', border: '1px solid var(--color-border)' }}>
        <SectionTitle>Technical Innovations</SectionTitle>
        <FeatureList>
          <FeatureItem><strong>Database Architecture:</strong> Separation of personal and health data for AI privacy</FeatureItem>
          <FeatureItem><strong>Performance Engineering:</strong> Custom Firestore indexes and intelligent caching</FeatureItem>
          <FeatureItem><strong>AI Ethics:</strong> Transparent algorithms with bias prevention measures</FeatureItem>
          <FeatureItem><strong>Healthcare Compliance:</strong> Designed to meet medical data protection standards</FeatureItem>
        </FeatureList>
      </div>
    </ProjectContainer>
  );
};

export default Project3;