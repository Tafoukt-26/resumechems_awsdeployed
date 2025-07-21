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
  }
`;

const ProjectDescription = styled.div`
  color: var(--color-text);
  line-height: 1.7;
  max-width: 100%;
  
  p {
    margin-bottom: 20px;
    font-family: 'Nunito Sans', sans-serif;
    
    strong {
      color: var(--color-heading);
      font-weight: 600;
    }
  }
  
  ul {
    margin: 20px 0;
    padding-left: 20px;
    
    li {
      margin-bottom: 8px;
      color: var(--color-text);
    }
  }
`;

const TechStackContainer = styled.div`
  margin: 30px 0;
`;

const TechTitle = styled.h3`
  color: var(--color-heading);
  font-size: 1.3rem;
  margin-bottom: 16px;
  font-family: 'Playfair Display', serif;
`;

const TechTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

const TechTag = styled.span`
  background: var(--color-primary);
  color: white;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 500;
`;

const FeatureSection = styled.div`
  margin-bottom: 40px;
`;

const FeatureTitle = styled.h3`
  color: var(--color-heading);
  font-size: 1.3rem;
  margin-bottom: 20px;
  font-family: 'Playfair Display', serif;
  display: flex;
  align-items: center;
  gap: 10px;
`;

const FeatureGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
`;

const KeyFeaturesGrid = styled.div`
  display: flex;
  gap: 20px;
  margin-bottom: 30px;
  
  @media (max-width: 1024px) {
    flex-direction: column;
  }
  
  > * {
    flex: 1;
    min-width: 0;
  }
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

const FeatureCardTitle = styled.h4`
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

const CodeBlock = styled.div`
  background: var(--color-code-bg);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 20px;
  margin: 20px 0;
  overflow-x: auto;
  font-family: 'Courier New', monospace;
  font-size: 14px;
  line-height: 1.5;
  
  .comment {
    color: var(--color-text-light);
    font-style: italic;
  }
  
  .keyword {
    color: var(--color-primary);
    font-weight: bold;
  }
  
  .string {
    color: #22c55e;
  }
  
  .function {
    color: #3b82f6;
  }
`;

const CodeHeader = styled.div`
  background: var(--color-surface);
  color: var(--color-text);
  padding: 10px 15px;
  margin: -20px -20px 20px -20px;
  border-bottom: 1px solid var(--color-border);
  font-weight: 600;
  font-size: 14px;
`;

const ProgressSection = styled.div`
  margin-top: 50px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
`;

const ProgressCard = styled.div`
  padding: 25px;
  border-radius: 12px;
  border: 1px solid var(--color-border);
  background: var(--color-surface);
`;

const ProgressTitle = styled.h3`
  color: var(--color-heading);
  font-family: 'Playfair Display', serif;
  margin-bottom: 15px;
  display: flex;
  align-items: center;
  gap: 10px;
`;

const ProgressList = styled.ul`
  list-style: none;
  padding: 0;
  
  li {
    padding: 8px 0;
    color: var(--color-text);
    border-bottom: 1px solid var(--color-border);
    
    &:last-child {
      border-bottom: none;
    }
  }
`;

const Project5: React.FC = () => {
  return (
    <ProjectContainer>
      <ProjectHeader>
        <BackgroundPattern />
        <ProjectTitle>Multi-Agent Chatbot (University Research Project)</ProjectTitle>
        <ProjectSubtitle>
          Modular AI-powered academic assistant with pluggable architecture - easily integrates into any existing application
        </ProjectSubtitle>
        <StatusBadge>Active Development</StatusBadge>
      </ProjectHeader>

      <ProjectContent>
        <ProjectDescription>
          <p>
            I designed and built a <strong>completely modular</strong> conversational AI system that can be seamlessly integrated into any existing web application or codebase. While demonstrated with University of Montreal's academic data through the Planifium API, the architecture is <strong>knowledge-agnostic</strong> and can work with any data source or domain expertise.
          </p>
          <p>
            What started as a university-specific solution evolved into a <strong>plug-and-play AI framework</strong> that developers can integrate into their existing applications with minimal configuration. The system's flexible architecture allows complete customization of knowledge sources, response formats, and conversation flows.
          </p>

          <TechStackContainer>
            <TechTitle>Technology Stack</TechTitle>
            <TechTags>
              <TechTag>Next.js 14</TechTag>
              <TechTag>TypeScript</TechTag>
              <TechTag>OpenAI GPT-4</TechTag>
              <TechTag>LLM Integration</TechTag>
              <TechTag>Multi-Agent Architecture</TechTag>
              <TechTag>Agent Orchestration</TechTag>
              <TechTag>Tailwind CSS</TechTag>
              <TechTag>MongoDB</TechTag>
              <TechTag>Node.js</TechTag>
              <TechTag>Planifium API</TechTag>
            </TechTags>
          </TechStackContainer>
        </ProjectDescription>

        <div>
          <FeatureSection>
            <FeatureTitle>Pluggable Architecture</FeatureTitle>
            <FeatureGrid>
              <FeatureCard>
                <FeatureCardTitle>Universal Integration</FeatureCardTitle>
                <FeatureDescription>
                  Drop-in compatibility with any existing React/Next.js application. Framework-agnostic core that works with Vue, Angular, or vanilla JavaScript.
                </FeatureDescription>
              </FeatureCard>
              
              <FeatureCard>
                <FeatureCardTitle>Configurable Knowledge Sources</FeatureCardTitle>
                <FeatureDescription>
                  API-agnostic design works with REST APIs, GraphQL, databases, or static files. Currently using Planifium API but easily swapped for any data source.
                </FeatureDescription>
              </FeatureCard>
              
              <FeatureCard>
                <FeatureCardTitle>Customizable Response Formats</FeatureCardTitle>
                <FeatureDescription>
                  Fully personalizable response templates and styling. Brand-agnostic interface that adapts to your design system.
                </FeatureDescription>
              </FeatureCard>
            </FeatureGrid>
          </FeatureSection>

          <FeatureSection>
            <FeatureTitle>Key Features</FeatureTitle>
            <KeyFeaturesGrid>
              <FeatureCard>
                <FeatureCardTitle>Adaptive AI Chat Interface</FeatureCardTitle>
                <FeatureDescription>
                  Configurable LLM integration with domain-specific prompt engineering and custom entity extraction rules.
                </FeatureDescription>
              </FeatureCard>
              
              <FeatureCard>
                <FeatureCardTitle>Developer-Friendly Configuration</FeatureCardTitle>
                <FeatureDescription>
                  Simple configuration files to define your knowledge schema with plug-and-play chat components.
                </FeatureDescription>
              </FeatureCard>
              
              <FeatureCard>
                <FeatureCardTitle>Universal Context Management</FeatureCardTitle>
                <FeatureDescription>
                  Knowledge-agnostic context understanding with flexible response formatting and multi-domain support.
                </FeatureDescription>
              </FeatureCard>
            </KeyFeaturesGrid>
          </FeatureSection>
        </div>
      </ProjectContent>

      <FeatureSection>
        <FeatureTitle>Core Architecture</FeatureTitle>
        <ProjectDescription>
          <p>
            The <strong>ChatOrchestrator System</strong> serves as the central intelligence hub managing conversation flow and intent analysis. It features an advanced NLP pipeline for accurate user intent recognition, multi-step reasoning for complex academic queries, and structured response generation with source attribution.
          </p>
        </ProjectDescription>
        
        <CodeBlock>
          <CodeHeader>chat-orchestrator.ts</CodeHeader>
          <pre>{`// Advanced conversation management with AI integration
export class ChatOrchestrator {
  private contextAgent: UniversalContextAgent
  private dataRetrieval: SmartDataRetrieval
  private intentStrategies: IntentStrategies
  private responseBuilder: ResponseBuilder

  constructor() {
    this.contextAgent = new UniversalContextAgent()
    this.dataRetrieval = new SmartDataRetrieval()
    this.intentStrategies = new IntentStrategies()
    this.responseBuilder = new ResponseBuilder()
  }

  async processMessage(message: string, conversationHistory: any[]): Promise<ChatResponse> {
    // Step 1: Analyze message with Universal Context Agent
    const universalContext = await this.contextAgent.analyze(message, conversationHistory || [])

    // Step 2: Smart data retrieval based on intelligent analysis
    const contextData = await this.dataRetrieval.fetchData(universalContext)

    // Step 3: Convert to enhanced intent analysis
    const intentAnalysis = convertToIntentAnalysis(universalContext)

    // Step 4: Try intent-specific strategies
    if (intentAnalysis.confidence > 0.3) {
      const bridgeContext = createBridgeContext(universalContext)
      const intentResult = await this.intentStrategies.executeIntent(
        intentAnalysis, 
        message, 
        contextData.courses || [], 
        bridgeContext
      )
      if (intentResult.handled) {
        // ... handle planner actions, build response, etc.
        return { ... }
      }
    }
    // ... fallback logic
  }
}`}</pre>
        </CodeBlock>
      </FeatureSection>

      <ProgressSection>
        <ProgressCard>
          <ProgressTitle>Completed Features</ProgressTitle>
          <ProgressList>
            <li>Core conversational AI with GPT-4 integration</li>
            <li>Real-time course search and program exploration</li>
            <li>Advanced schedule conflict detection</li>
            <li>Responsive chat interface with persistent state</li>
            <li>Multi-language support and entity extraction</li>
          </ProgressList>
        </ProgressCard>

        <ProgressCard>
          <ProgressTitle>In Progress</ProgressTitle>
          <ProgressList>
            <li>Enhanced calendar integration with external systems</li>
            <li>Advanced analytics for academic planning insights</li>
            <li>Mobile app development for cross-platform access</li>
            <li>Integration with additional university databases</li>
          </ProgressList>
        </ProgressCard>

        <ProgressCard>
          <ProgressTitle>Most Impactful Next Steps</ProgressTitle>
          <ProgressList>
            <li>University System Integration - Direct registration and transcript integration</li>
            <li>Predictive Academic Analytics - ML models for optimal course sequencing</li>
            <li>Collaborative Features - Shared planning sessions and peer reviews</li>
            <li>AI-powered degree completion planning</li>
          </ProgressList>
        </ProgressCard>
      </ProgressSection>
    </ProjectContainer>
  );
};

export default Project5;