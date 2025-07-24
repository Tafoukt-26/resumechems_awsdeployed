import React from 'react';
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
  gap: 20px;
  align-items: center;
  justify-content: center;
  margin-top: 20px;
  flex-wrap: wrap;
`;

const StatusBadge = styled.div<{ $isDark?: boolean }>`
  display: inline-block;
  background: ${props => props.$isDark 
    ? 'linear-gradient(135deg, #8B5CF6 0%, #A855F7 100%)' 
    : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  };
  color: white;
  padding: 12px 24px;
  border-radius: 25px;
  font-size: 16px;
  font-weight: 600;
  min-width: 140px;
  text-align: center;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(102, 126, 234, 0.6);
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
    padding-left: 30px;
    list-style-type: disc;
    
    li {
      margin-bottom: 12px;
      color: var(--color-text);
      font-family: 'Nunito Sans', sans-serif;
      line-height: 1.6;
      
      strong {
        color: var(--color-heading);
        font-weight: 600;
      }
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

const FeatureCard = styled.div<{ $isDark?: boolean }>`
  padding: 20px;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: ${props => props.$isDark 
    ? 'linear-gradient(135deg, #090040 0%, #B13BFF 100%)' 
    : 'linear-gradient(135deg, #F5EFFF 0%, #CDC1FF 100%)'
  };
  color: ${props => props.$isDark ? '#ffffff' : 'var(--color-text)'};
`;

const FeatureIcon = styled.div`
  font-size: 2rem;
  margin-bottom: 15px;
  color: var(--color-primary);
`;

const FeatureCardTitle = styled.h4<{ $isDark?: boolean }>`
  font-size: 1.1rem;
  color: ${props => props.$isDark ? '#ffffff' : 'var(--color-heading)'};
  margin-bottom: 10px;
  font-family: 'Playfair Display', serif;
  font-weight: 600;
`;

const FeatureDescription = styled.div<{ $isDark?: boolean }>`
  color: ${props => props.$isDark ? '#e5e5e5' : 'var(--color-text)'};
  font-size: 14px;
  line-height: 1.5;
  
  ul {
    margin: 0;
    padding-left: 20px;
    list-style-type: disc;
    
    li {
      margin-bottom: 8px;
      color: ${props => props.$isDark ? '#e5e5e5' : 'var(--color-text)'};
      
      &:last-child {
        margin-bottom: 0;
      }
    }
  }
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

const ProgressCard = styled.div<{ $isDark?: boolean }>`
  padding: 25px;
  border-radius: 12px;
  border: 1px solid var(--color-border);
  background: ${props => props.$isDark 
    ? 'linear-gradient(135deg, #090040 0%, #B13BFF 100%)' 
    : 'linear-gradient(135deg, #F5EFFF 0%, #CDC1FF 100%)'
  };
  color: ${props => props.$isDark ? '#ffffff' : 'var(--color-text)'};
`;

const ProgressTitle = styled.h3<{ $isDark?: boolean }>`
  color: ${props => props.$isDark ? '#ffffff' : 'var(--color-heading)'};
  font-family: 'Playfair Display', serif;
  margin-bottom: 15px;
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 600;
`;

const ProgressList = styled.ul<{ $isDark?: boolean }>`
  list-style: none;
  padding: 0;
  
  li {
    padding: 8px 0;
    color: ${props => props.$isDark ? '#e5e5e5' : 'var(--color-text)'};
    border-bottom: 1px solid ${props => props.$isDark ? 'rgba(255,255,255,0.2)' : 'var(--color-border)'};
    
    &:last-child {
      border-bottom: none;
    }
  }
`;

const Project5: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  
  return (
    <ProjectContainer>
      <ProjectHeader>
        <BackgroundPattern />
        <ProjectTitle>Multi-Agent Chatbot (University Research Project)</ProjectTitle>
        <ProjectSubtitle>
          Modular AI-powered academic assistant with pluggable architecture - easily integrates into any existing application
        </ProjectSubtitle>
        <ButtonContainer>
          <StatusBadge $isDark={isDark}>Active Development</StatusBadge>
          <LiveDemoButton href="https://better-studium.replit.app/" target="_blank" rel="noopener noreferrer">
            View Live Demo
          </LiveDemoButton>
        </ButtonContainer>
      </ProjectHeader>

      <ProjectContent>
        <ProjectDescription>
          <p>
            A <strong>plug-and-play AI framework</strong> that evolved from university-specific needs into a knowledge-agnostic solution. The agent-based architecture enables complete customization of knowledge sources, response formats, and conversation flows across any domain.
          </p>
          
          <p>
            <strong>Model Context Protocol (MCP) Integration:</strong> Built on the open MCP standard that standardizes AI-system interactions with external tools and data sources. MCP acts as a universal translator, enabling seamless communication between AI models and various systems. Our implementation leverages MCP to create robust, scalable connections between multiple AI agents and external knowledge bases, delivering enhanced contextual understanding and task performance.
          </p>

          <TechStackContainer>
            <TechTitle>Technology Stack</TechTitle>
            <TechTags>
              <TechTag>Next.js 14</TechTag>
              <TechTag>React</TechTag>
              <TechTag>TypeScript</TechTag>
              <TechTag>OpenAI GPT-4</TechTag>
              <TechTag>LLM Integration</TechTag>
              <TechTag>Multi-Agent Architecture</TechTag>
              <TechTag>Agent Orchestration</TechTag>
              <TechTag>MCP (Model Context Protocol)</TechTag>
              <TechTag>AI Framework</TechTag>
              <TechTag>Conversational AI</TechTag>
              <TechTag>Natural Language Processing</TechTag>
              <TechTag>Context Management</TechTag>
              <TechTag>Tailwind CSS</TechTag>
              <TechTag>Node.js</TechTag>
              <TechTag>MongoDB</TechTag>
              <TechTag>Planifium API</TechTag>
              <TechTag>REST APIs</TechTag>
              <TechTag>Responsive Design</TechTag>
              <TechTag>Real-time Communication</TechTag>
            </TechTags>
          </TechStackContainer>
        </ProjectDescription>

        <div>
          <FeatureSection>
            <FeatureTitle>Multi-Agent Orchestration</FeatureTitle>
            <ProjectDescription>
              <ul>
                <li>I <strong>architected and developed</strong> a next-generation conversational AI system built on a <strong>true multi-agent paradigm</strong></li>
                <li>Each <strong>specialized agent</strong>—context analyzer, data retriever, intent strategist, and response builder—<strong>collaborates in real time</strong> to process user queries</li>
                <li>Enables <strong>advanced reasoning</strong>, <strong>robust extensibility</strong>, and <strong>domain-agnostic intelligence</strong> through distributed processing</li>
                <li><strong>Modular design</strong> empowers developers to <strong>extend, swap, or enhance any agent independently</strong></li>
                <li>Makes the system <strong>adaptable to new data sources</strong> and use cases without architectural changes</li>
              </ul>
            </ProjectDescription>
          </FeatureSection>
        </div>

      </ProjectContent>

      <FeatureSection>
        <FeatureTitle>Key Features</FeatureTitle>
        <KeyFeaturesGrid>
          <FeatureCard $isDark={isDark}>
            <FeatureCardTitle $isDark={isDark}>Multi-Agent Collaboration</FeatureCardTitle>
            <FeatureDescription $isDark={isDark}>
              <ul>
                <li>Specialized agents for context, data, intent, and response</li>
                <li>Work in concert for accurate, context-aware, and extensible conversational intelligence</li>
              </ul>
            </FeatureDescription>
          </FeatureCard>
          
          <FeatureCard $isDark={isDark}>
            <FeatureCardTitle $isDark={isDark}>Pluggable & Extensible</FeatureCardTitle>
            <FeatureDescription $isDark={isDark}>
              <ul>
                <li>Easily add, replace, or enhance agents and knowledge sources</li>
                <li>Drop-in compatibility with any React/Next.js app</li>
                <li>Framework-agnostic core supports Vue, Angular, or vanilla JS</li>
              </ul>
            </FeatureDescription>
          </FeatureCard>
          
          <FeatureCard $isDark={isDark}>
            <FeatureCardTitle $isDark={isDark}>Configurable Knowledge Sources</FeatureCardTitle>
            <FeatureDescription $isDark={isDark}>
              <ul>
                <li>API-agnostic design works with REST, GraphQL, databases, or static files</li>
                <li>Swap data sources with minimal configuration</li>
              </ul>
            </FeatureDescription>
          </FeatureCard>
        </KeyFeaturesGrid>

        <KeyFeaturesGrid>
          <FeatureCard $isDark={isDark}>
            <FeatureCardTitle $isDark={isDark}>Customizable Response Formats</FeatureCardTitle>
            <FeatureDescription $isDark={isDark}>
              <ul>
                <li>Fully personalizable templates and styling</li>
                <li>Brand-agnostic interface adapts to any design system</li>
              </ul>
            </FeatureDescription>
          </FeatureCard>
          
          <FeatureCard $isDark={isDark}>
            <FeatureCardTitle $isDark={isDark}>Adaptive AI Chat Interface</FeatureCardTitle>
            <FeatureDescription $isDark={isDark}>
              <ul>
                <li>Configurable LLM integration</li>
                <li>Domain-specific prompt engineering and custom entity extraction</li>
              </ul>
            </FeatureDescription>
          </FeatureCard>
          
          <FeatureCard $isDark={isDark}>
            <FeatureCardTitle $isDark={isDark}>Universal Context Management</FeatureCardTitle>
            <FeatureDescription $isDark={isDark}>
              <ul>
                <li>Knowledge-agnostic context understanding</li>
                <li>Flexible response formatting and multi-domain support</li>
              </ul>
            </FeatureDescription>
          </FeatureCard>
        </KeyFeaturesGrid>
      </FeatureSection>

      <FeatureSection>
        <FeatureTitle>Core Architecture</FeatureTitle>
        <ProjectDescription>
          <p>
            The <strong>ChatOrchestrator</strong> system is the central intelligence hub, managing conversation flow and intent analysis. It features an advanced NLP pipeline for accurate user intent recognition, multi-step reasoning for complex queries, and structured response generation with source attribution.
          </p>
        </ProjectDescription>
        
        <CodeBlock>
          <CodeHeader>chat-orchestrator.ts</CodeHeader>
          <pre>{`// Advanced conversation management with multi-agent orchestration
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
    // 1. Context analysis by a dedicated agent
    const universalContext = await this.contextAgent.analyze(message, conversationHistory)
    // 2. Data retrieval by a specialized agent
    const contextData = await this.dataRetrieval.fetchData(universalContext)
    // 3. Intent strategy selection and execution
    const intentAnalysis = convertToIntentAnalysis(universalContext)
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
        <ProgressCard $isDark={isDark}>
          <ProgressTitle $isDark={isDark}>Completed Features</ProgressTitle>
          <ProgressList $isDark={isDark}>
            <li>Core conversational AI with GPT-4 integration</li>
            <li>Real-time course search and program exploration</li>
            <li>Advanced schedule conflict detection</li>
            <li>Responsive chat interface with persistent state</li>
            <li>Multi-language support and entity extraction</li>
          </ProgressList>
        </ProgressCard>

        <ProgressCard $isDark={isDark}>
          <ProgressTitle $isDark={isDark}>In Progress</ProgressTitle>
          <ProgressList $isDark={isDark}>
            <li>Enhanced calendar integration with external systems</li>
            <li>Advanced analytics for academic planning insights</li>
            <li>Mobile app development for cross-platform access</li>
            <li>Integration with additional university databases</li>
          </ProgressList>
        </ProgressCard>

        <ProgressCard $isDark={isDark}>
          <ProgressTitle $isDark={isDark}>Most Impactful Next Steps</ProgressTitle>
          <ProgressList $isDark={isDark}>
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