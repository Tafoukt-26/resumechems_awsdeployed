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

const TestProjectButton = styled.a`
  display: inline-block;
  background: linear-gradient(135deg, #8B5CF6 0%, #7C3AED 100%);
  color: white;
  padding: 12px 24px;
  border-radius: 25px;
  text-decoration: none;
  font-size: 16px;
  font-weight: 600;
  font-family: 'Nunito Sans', sans-serif;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(139, 92, 246, 0.4);
  min-width: 140px;
  text-align: center;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(139, 92, 246, 0.6);
    background: linear-gradient(135deg, #7C3AED 0%, #6D28D9 100%);
    text-decoration: none;
    color: white;
  }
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

const ApplicationSection = styled.div`
  margin-top: 50px;
`;

const UsageSteps = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-top: 30px;
`;

const StepCard = styled.div`
  background: var(--color-accent);
  padding: 25px;
  border-radius: 10px;
  border: 1px solid var(--color-border);
  text-align: center;
`;

const StepNumber = styled.div`
  background: var(--color-primary);
  color: var(--color-button-text);
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 18px;
  margin: 0 auto 15px;
`;

const StepTitle = styled.h4`
  font-size: 1.1rem;
  color: var(--color-heading);
  margin-bottom: 10px;
  font-family: 'Playfair Display', serif;
`;

const StepDescription = styled.p`
  color: var(--color-text);
  font-size: 14px;
  line-height: 1.5;
`;

const BenefitsSection = styled.div`
  margin-top: 50px;
`;

const BenefitsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
  margin-top: 30px;
`;

const BenefitColumn = styled.div`
  background: var(--color-accent);
  padding: 25px;
  border-radius: 10px;
  border: 1px solid var(--color-border);
`;

const BenefitTitle = styled.h4`
  font-size: 1.2rem;
  color: var(--color-heading);
  margin-bottom: 15px;
  font-family: 'Playfair Display', serif;
`;

const BenefitList = styled.ul`
  list-style-type: none;
  margin: 0;
`;

const BenefitItem = styled.li`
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
          Smart web application that helps job seekers customize their CVs and create personalized cover letters 
          for specific job applications using AI technology to analyze and generate tailored documents
        </ProjectSubtitle>
        
        <ButtonContainer>
          <TestProjectButton 
            href="https://cv-tailor-pro-Tahazak.replit.app" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            Test the Project
          </TestProjectButton>
        </ButtonContainer>
      </ProjectHeader>

      <ProjectContent>
        <ProjectDescription>
          <p>
            CV Tailor Pro is a <strong>smart web application</strong> that helps job seekers customize their CVs and create personalized cover letters for specific job applications. The app uses AI technology to analyze your existing CV against any job posting and generates tailored documents that match what employers are looking for.
          </p>
          <p>
            The application <strong>uploads and analyzes your CV</strong> (PDF or Word documents), reads job descriptions and requirements, creates customized cover letters using AI, and provides job match analytics and recommendations. It generates professional PDF documents for download with real-time editing capabilities.
          </p>
          <p>
            The AI generation system <strong>does not hallucinate or fabricate information</strong>, ensuring complete accuracy and authenticity in all generated content. It exclusively draws from the <strong>relevant experiences, skills, and qualifications</strong> provided in the user's uploaded CV, maintaining truthfulness while optimizing presentation for each specific job opportunity.
          </p>
        </ProjectDescription>

        <ProjectFeatures>
          <SectionTitle>Main Features</SectionTitle>
          <FeatureList>
            <FeatureItem>Uploads and analyzes your CV (PDF or Word documents)</FeatureItem>
            <FeatureItem>Reads job descriptions and requirements</FeatureItem>
            <FeatureItem>Creates customized cover letters using AI</FeatureItem>
            <FeatureItem>Provides job match analytics and recommendations</FeatureItem>
            <FeatureItem>Generates professional PDF documents for download</FeatureItem>
            <FeatureItem>Offers real-time editing capabilities</FeatureItem>
            <FeatureItem>Multi-language support (English and French)</FeatureItem>
            <FeatureItem>AI detection avoidance with human-like writing</FeatureItem>
          </FeatureList>
        </ProjectFeatures>
      </ProjectContent>

      <TechStack>
        <TechTitle>Technology Stack</TechTitle>
        <TechTags>
          <TechTag>React</TechTag>
          <TechTag>TypeScript</TechTag>
          <TechTag>Vite</TechTag>
          <TechTag>Tailwind CSS</TechTag>
          <TechTag>shadcn/ui</TechTag>
          <TechTag>Wouter</TechTag>
          <TechTag>React Query</TechTag>
          <TechTag>React Hook Form</TechTag>
          <TechTag>Zod</TechTag>
          <TechTag>Tiptap Editor</TechTag>
          <TechTag>Express.js</TechTag>
          <TechTag>Multer</TechTag>
          <TechTag>PDFKit</TechTag>
          <TechTag>Drizzle ORM</TechTag>
          <TechTag>PostgreSQL</TechTag>
          <TechTag>pdf-parse</TechTag>
          <TechTag>mammoth</TechTag>
          <TechTag>Anthropic Claude API</TechTag>
          <TechTag>AI Detection Avoidance</TechTag>
        </TechTags>
      </TechStack>

      <ApplicationSection>
        <SectionTitle>How to Use the Application</SectionTitle>
        <UsageSteps>
          <StepCard>
            <StepNumber>1</StepNumber>
            <StepTitle>Upload Your CV</StepTitle>
            <StepDescription>
              Drag and drop or select your CV file (PDF or Word format). Maximum file size: 10MB. 
              The system extracts and analyzes your experience, skills, and background.
            </StepDescription>
          </StepCard>
          
          <StepCard>
            <StepNumber>2</StepNumber>
            <StepTitle>Enter Job Details</StepTitle>
            <StepDescription>
              Input the job title you're applying for, add the company name, paste the complete job description, 
              and optionally add specific key skills mentioned in the posting.
            </StepDescription>
          </StepCard>
          
          <StepCard>
            <StepNumber>3</StepNumber>
            <StepTitle>AI Processing</StepTitle>
            <StepDescription>
              The system analyzes your CV against the job requirements, generates a personalized cover letter, 
              creates detailed job match analytics, and shows real-time progress during processing.
            </StepDescription>
          </StepCard>
          
          <StepCard>
            <StepNumber>4</StepNumber>
            <StepTitle>Review & Download</StepTitle>
            <StepDescription>
              Review your generated cover letter, edit content using the built-in rich text editor, 
              view detailed analytics about your job match, and download professional PDF documents.
            </StepDescription>
          </StepCard>
        </UsageSteps>
      </ApplicationSection>

      <ApplicationSection>
        <SectionTitle>AI Integration</SectionTitle>
        <p>
          The application utilizes <strong>Anthropic Claude API (claude-3-7-sonnet-20250219)</strong> as the main AI engine that 
          analyzes CV content and job descriptions, generates personalized cover letters, creates job match analytics, 
          and provides improvement recommendations. It supports both English and French languages with AI detection 
          avoidance through custom algorithms to make generated content appear human-written.
        </p>
        <p>
          Additional services include language detection that automatically detects content language for proper formatting, 
          ensuring a seamless experience regardless of the user's preferred language.
        </p>
      </ApplicationSection>

      <BenefitsSection>
        <SectionTitle>What the App Brings to the World</SectionTitle>
        <BenefitsGrid>
          <BenefitColumn>
            <BenefitTitle>For Job Seekers</BenefitTitle>
            <BenefitList>
              <BenefitItem><strong>Time Saving</strong> - Eliminates hours of manual cover letter writing</BenefitItem>
              <BenefitItem><strong>Better Job Matching</strong> - Shows exactly how well you fit a specific role</BenefitItem>
              <BenefitItem><strong>Professional Quality</strong> - Creates polished, employer-ready documents</BenefitItem>
              <BenefitItem><strong>Skill Gap Analysis</strong> - Identifies what skills you need to develop</BenefitItem>
              <BenefitItem><strong>Competitive Advantage</strong> - Tailored applications perform better than generic ones</BenefitItem>
            </BenefitList>
          </BenefitColumn>

          <BenefitColumn>
            <BenefitTitle>For the Job Market</BenefitTitle>
            <BenefitList>
              <BenefitItem><strong>Reduced Application Noise</strong> - Better-matched applications mean less time wasted for recruiters</BenefitItem>
              <BenefitItem><strong>Improved Hiring Quality</strong> - More relevant candidates apply for appropriate roles</BenefitItem>
              <BenefitItem><strong>Career Development Support</strong> - Helps people understand skill requirements better</BenefitItem>
              <BenefitItem><strong>Accessibility</strong> - Makes professional application writing accessible to everyone</BenefitItem>
            </BenefitList>
          </BenefitColumn>

          <BenefitColumn>
            <BenefitTitle>Key Benefits Summary</BenefitTitle>
            <BenefitList>
              <BenefitItem>Save hours on each job application</BenefitItem>
              <BenefitItem>Increase interview callback rates</BenefitItem>
              <BenefitItem>Understand exactly what employers want</BenefitItem>
              <BenefitItem>Get actionable career development advice</BenefitItem>
              <BenefitItem>Create professional-quality documents instantly</BenefitItem>
              <BenefitItem>Fast, modern web technology with secure document processing</BenefitItem>
            </BenefitList>
          </BenefitColumn>
        </BenefitsGrid>
      </BenefitsSection>

    </ProjectContainer>
  );
};

export default Project6;