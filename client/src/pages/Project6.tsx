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

const StatusBadge = styled.div<{ $isDark?: boolean }>`
  display: inline-block;
  background: ${props => props.$isDark 
    ? 'linear-gradient(135deg, #2d1b69 0%, #4c1d95 100%)' 
    : 'linear-gradient(135deg, #f3e8ff 0%, #e9d5ff 100%)'
  };
  color: ${props => props.$isDark ? '#c4b5fd' : '#7c3aed'};
  border: ${props => props.$isDark 
    ? '1px solid rgba(196, 181, 253, 0.2)' 
    : '1px solid rgba(124, 58, 237, 0.2)'
  };
  padding: 12px 24px;
  border-radius: 25px;
  font-size: 16px;
  font-weight: 600;
  min-width: 140px;
  text-align: center;
  cursor: default;
`;

const BackgroundPattern = styled.div`
  position: absolute;
  width: 600px;
  height: 300px;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  background: radial-gradient(ellipse 200% 100% at 50% -30%, rgba(139, 92, 246, 0.3) 0%, rgba(139, 92, 246, 0.1) 40%, transparent 100%);
  pointer-events: none;
  z-index: 0;
  
  @media (max-width: 768px) {
    width: 400px;
    height: 200px;
    opacity: 0.7;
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
    position: absolute;
    left: 0;
    color: var(--color-primary-dark);
    font-size: 1.5rem;
    line-height: 1;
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
  color: var(--color-text);
  padding: 6px 12px;
  border-radius: 15px;
  font-size: 14px;
  font-weight: 500;
  border: 1px solid var(--color-border);
  transition: all 0.2s;

  &:hover {
    background-color: var(--color-primary);
    color: var(--color-button-text);
    transform: translateY(-1px);
  }
`;

const CoreArchitecture = styled.div`
  margin-top: 50px;
`;

const CodeSection = styled.div`
  background-color: var(--color-accent);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 20px;
  margin: 20px 0;
  overflow-x: auto;
`;

const CodeHeader = styled.div`
  font-size: 14px;
  color: var(--color-text);
  margin-bottom: 15px;
  font-weight: 600;
`;

const CodeBlock = styled.pre`
  margin: 0;
  font-family: 'JetBrains Mono', 'Fira Code', 'Consolas', monospace;
  font-size: 13px;
  line-height: 1.5;
  color: var(--color-text);
  white-space: pre-wrap;
  word-break: break-word;
`;

const ProgressSection = styled.div`
  margin-top: 50px;
`;

const ProgressGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
  margin-top: 30px;
`;

const ProgressColumn = styled.div`
  background: var(--color-accent);
  padding: 25px;
  border-radius: 10px;
  border: 1px solid var(--color-border);
`;

const ProgressTitle = styled.h4`
  font-size: 1.2rem;
  color: var(--color-heading);
  margin-bottom: 15px;
  font-family: 'Playfair Display', serif;
`;

const ProgressList = styled.ul`
  list-style-type: none;
  margin: 0;
`;

const ProgressItem = styled.li`
  margin-bottom: 12px;
  padding: 8px 0;
  color: var(--color-text);
  font-size: 14px;
  border-bottom: 1px solid var(--color-border-light);
  
  &:last-child {
    border-bottom: none;
  }
`;

const Project6 = () => {
  return (
    <ProjectContainer>
      <ProjectHeader>
        <BackgroundPattern />
        <ProjectTitle>CV Tailor Pro</ProjectTitle>
        <ProjectSubtitle>
          AI-powered job application document optimizer with human-like content generation - 
          intelligently tailors CVs and cover letters to match specific job requirements
        </ProjectSubtitle>
        
        <ButtonContainer>
          <StatusBadge>Active Development</StatusBadge>
        </ButtonContainer>
      </ProjectHeader>

      <ProjectContent>
        <ProjectDescription>
          <p>
            This project presents a <strong>comprehensive AI-powered job application optimization system</strong> that automatically tailors CVs and cover letters to specific job requirements while providing detailed analytics for career development. The platform utilizes advanced natural language processing to analyze job descriptions and generate personalized application materials with human-like writing patterns.
          </p>
          <p>
            Beyond document generation, the system includes an <strong>intelligent Analytics engine</strong> that provides match score calculations, requirements analysis (met vs missing), improvement recommendations, and prioritized action items for career advancement. This transforms the tool from a simple document generator into a complete job application analyzer.
          </p>
          <p>
            The system incorporates <strong>anti-detection algorithms</strong> that produce authentic content variations, ensuring generated documents bypass automated screening tools while the analytics provide actionable insights for long-term career development and strategic job targeting.
          </p>
        </ProjectDescription>

        <ProjectFeatures>
          <SectionTitle>Key Features</SectionTitle>
          <FeatureList>
            <FeatureItem>Multi-step processing workflow with drag-and-drop CV upload</FeatureItem>
            <FeatureItem>AI-powered content optimization with Anthropic Claude integration</FeatureItem>
            <FeatureItem>Comprehensive Analytics engine with match score calculation</FeatureItem>
            <FeatureItem>Requirements analysis showing met vs missing job criteria</FeatureItem>
            <FeatureItem>Improvement recommendations with prioritized action items</FeatureItem>
            <FeatureItem>Advanced humanization algorithms for AI detection avoidance</FeatureItem>
            <FeatureItem>Professional PDF generation with custom styling</FeatureItem>
            <FeatureItem>Real-time processing status with progress visualization</FeatureItem>
            <FeatureItem>Multiple document formats support (PDF/DOCX)</FeatureItem>
          </FeatureList>
        </ProjectFeatures>
      </ProjectContent>

      <TechStack>
        <TechTitle>Technology Stack</TechTitle>
        <TechTags>
          <TechTag>React 18</TechTag>
          <TechTag>TypeScript</TechTag>
          <TechTag>Vite</TechTag>
          <TechTag>Express.js</TechTag>
          <TechTag>Anthropic Claude API</TechTag>
          <TechTag>AI Content Generation</TechTag>
          <TechTag>Document Processing</TechTag>
          <TechTag>Human-like Text Generation</TechTag>
          <TechTag>AI Detection Avoidance</TechTag>
          <TechTag>Tailwind CSS</TechTag>
          <TechTag>shadcn/ui</TechTag>
          <TechTag>React Query</TechTag>
          <TechTag>Zod Validation</TechTag>
          <TechTag>PDFKit</TechTag>
          <TechTag>Multer</TechTag>
          <TechTag>File Processing</TechTag>
          <TechTag>PDF/DOCX Parsing</TechTag>
          <TechTag>PostgreSQL</TechTag>
          <TechTag>Drizzle ORM</TechTag>
          <TechTag>Professional Document Design</TechTag>
          <TechTag>REST API Architecture</TechTag>
        </TechTags>
      </TechStack>

      <CoreArchitecture>
        <SectionTitle>Intelligent Document Processing & Analytics Engine</SectionTitle>
        <p>
          I architected and developed a comprehensive document optimization system built on advanced AI-powered 
          analysis and generation. The multi-step processing pipeline analyzes uploaded CVs, extracts key skills 
          and experiences, and cross-references them with job requirements to create perfectly tailored application 
          documents alongside detailed career analytics.
        </p>
        <p>
          The system generates comprehensive analytics including match score calculations, requirements analysis 
          (met vs missing criteria), improvement recommendations, and prioritized career development action items. 
          This transforms the platform from document generation into strategic career planning.
        </p>
        <p>
          Advanced humanization algorithms ensure all generated content appears naturally written, incorporating 
          authentic writing patterns, subtle variations, and natural imperfections that help content bypass AI 
          detection systems. Modular architecture enables seamless integration of new AI models, document formats, 
          and optimization strategies without system-wide changes.
        </p>

        <CodeSection>
          <CodeHeader>Advanced document processing with AI-powered optimization</CodeHeader>
          <CodeBlock>{`export class DocumentProcessor {
  private anthropicService: AnthropicService
  private humanizationEngine: HumanizationEngine
  private pdfGenerator: PDFGenerator
  private textExtractor: TextExtractor

  async processApplication(applicationId: number): Promise<ProcessingResult> {
    // 1. Extract and analyze original CV content
    const cvContent = await this.textExtractor.extractText(originalCV)
    
    // 2. Generate tailored CV with AI optimization
    const tailoredContent = await this.anthropicService.generateTailoredCV(
      cvContent, jobTitle, companyName, jobDescription, keySkills
    )
    
    // 3. Apply humanization algorithms for AI detection avoidance
    const humanizedContent = this.humanizationEngine.humanizeText(tailoredContent.content)
    
    // 4. Generate professional PDF with custom styling
    const pdfBuffer = await this.pdfGenerator.createPDF(humanizedContent, {
      documentType: 'cv',
      title: \`\${jobTitle} - Tailored CV\`
    })
    
    // 5. Create cover letter with matching optimization
    const coverLetter = await this.generateCoverLetter(cvContent, jobDetails)
    
    return { tailoredCV: pdfBuffer, coverLetter, highlights }
  }
}`}</CodeBlock>
        </CodeSection>
      </CoreArchitecture>

      <ProgressSection>
        <SectionTitle>Development Progress</SectionTitle>
        <ProgressGrid>
          <ProgressColumn>
            <ProgressTitle>Completed Features</ProgressTitle>
            <ProgressList>
              <ProgressItem>Multi-format document upload and processing (PDF/DOCX)</ProgressItem>
              <ProgressItem>AI-powered CV and cover letter generation with Claude integration</ProgressItem>
              <ProgressItem>Advanced humanization engine with multiple text processing techniques</ProgressItem>
              <ProgressItem>Professional PDF generation with custom styling and typography</ProgressItem>
              <ProgressItem>Real-time processing status with animated progress indicators</ProgressItem>
              <ProgressItem>Responsive web interface with dark/light theme support</ProgressItem>
              <ProgressItem>Comprehensive form validation and error handling</ProgressItem>
            </ProgressList>
          </ProgressColumn>

          <ProgressColumn>
            <ProgressTitle>In Progress</ProgressTitle>
            <ProgressList>
              <ProgressItem>Enhanced template library with industry-specific designs</ProgressItem>
              <ProgressItem>Advanced analytics dashboard for optimization tracking</ProgressItem>
              <ProgressItem>Batch processing capabilities for multiple applications</ProgressItem>
              <ProgressItem>Integration with popular job boards and application systems</ProgressItem>
              <ProgressItem>Mobile-responsive document preview and editing</ProgressItem>
            </ProgressList>
          </ProgressColumn>

          <ProgressColumn>
            <ProgressTitle>Most Impactful Next Steps</ProgressTitle>
            <ProgressList>
              <ProgressItem><strong>Enterprise Integration</strong> - Direct API integration with major job boards and ATS systems</ProgressItem>
              <ProgressItem><strong>ML-Powered Analytics</strong> - Success rate tracking and optimization suggestions based on application outcomes</ProgressItem>
              <ProgressItem><strong>Advanced Personalization</strong> - Industry-specific templates and writing style adaptation</ProgressItem>
              <ProgressItem><strong>Collaborative Features</strong> - Multi-user workspaces and document sharing capabilities</ProgressItem>
            </ProgressList>
          </ProgressColumn>
        </ProgressGrid>
      </ProgressSection>

    </ProjectContainer>
  );
};

export default Project6;