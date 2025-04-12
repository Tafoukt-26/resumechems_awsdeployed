import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { Document, Page, pdfjs } from 'react-pdf';
import cvThumbnail from '../assets/images/cv_thumbnail.png';
import cvFile from '../assets/files/cv_chems_en.pdf';

// Initialize PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.js`;

const HomeContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

// Blog-like hero section
const Hero = styled.div`
  position: relative;
  margin-bottom: 60px;
  padding: 40px 0;
  text-align: center;
  border-bottom: 1px solid var(--color-border);
  overflow: hidden;
  
  @media (min-width: 768px) {
    padding: 60px 0;
  }
`;

const Title = styled.h1`
  font-size: 3rem;
  margin-bottom: 20px;
  color: var(--color-heading);
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
  
  @media (min-width: 768px) {
    font-size: 3.5rem;
  }
`;

const Subtitle = styled.p`
  font-size: 1.2rem;
  color: var(--color-text-light);
  margin-bottom: 30px;
  max-width: 700px;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.6;
`;

const HeroButtons = styled.div`
  display: flex;
  gap: 20px;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 30px;
`;

const Button = styled(Link)`
  display: inline-block;
  background-color: var(--color-primary);
  color: var(--color-button-text);
  padding: 14px 30px;
  font-size: 1rem;
  border-radius: 30px;
  transition: all 0.3s;
  font-weight: 600;
  text-decoration: none;
  box-shadow: var(--shadow-soft);
  border: none;
  border-bottom: none;
  
  &:hover {
    background-color: var(--color-primary-dark);
    transform: translateY(-2px);
    box-shadow: var(--shadow-medium);
    text-decoration: none;
    border-bottom: none;
    color: var(--color-button-text);
  }
`;

const SecondaryButton = styled(Button)`
  background-color: white;
  color: var(--color-primary-dark);
  border: 2px solid var(--color-primary);
  
  &:hover {
    background-color: var(--color-accent);
    color: var(--color-primary-dark);
    border-color: var(--color-primary-dark);
  }
`;

// Main content area
const MainContent = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 60px;
  
  @media (min-width: 992px) {
    grid-template-columns: 2fr 1fr;
    gap: 60px;
  }
`;

// Featured Articles Section (Projects)
const FeaturedSection = styled.section`
  margin-bottom: 60px;
`;

const SectionTitle = styled.h2`
  font-size: 1.8rem;
  margin-bottom: 30px;
  color: var(--color-heading);
  position: relative;
  padding-bottom: 12px;
  
  &:after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 60px;
    height: 3px;
    background-color: var(--color-primary);
  }
`;

const ArticlesList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 40px;
`;

const Article = styled.article`
  background-color: var(--color-card);
  border-radius: 12px;
  overflow: hidden;
  transition: all 0.3s;
  box-shadow: var(--shadow-card);
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-medium);
  }
`;

const ArticleImage = styled.div`
  height: 150px;
  background-position: center;
  background-size: cover;
  position: relative;
  overflow: hidden;
`;

const ArticleOverlay = styled.div`
  position: absolute;
  inset: 0;
  opacity: 0.15;
  background-size: cover;
  background-position: center;
`;

const IconContainer = styled.div`
  position: absolute;
  top: 15px;
  right: 15px;
  background-color: var(--color-primary);
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  color: white;
  font-size: 16px;
  box-shadow: var(--shadow-soft);
`;

const ArticleContent = styled.div`
  padding: 30px;
`;

const ArticleTitle = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 12px;
  color: var(--color-heading);
  transition: color 0.2s;
  
  &:hover {
    color: var(--color-primary-dark);
  }
`;

const ArticleDescription = styled.p`
  color: var(--color-text);
  margin-bottom: 20px;
  line-height: 1.6;
`;

const ReadMoreLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  color: var(--color-primary-dark);
  font-weight: 600;
  transition: all 0.2s;
  border-bottom: 1px solid transparent;
  padding-bottom: 2px;
  
  &:hover {
    color: var(--color-primary-dark);
    border-bottom: 1px solid var(--color-primary-dark);
  }
  
  i {
    margin-left: 6px;
    font-size: 14px;
    transition: transform 0.2s;
  }
  
  &:hover i {
    transform: translateX(3px);
  }
`;

// Sidebar Components
const Sidebar = styled.aside`
`;

const SidebarWidget = styled.div`
  background-color: var(--color-card);
  border-radius: 12px;
  padding: 25px;
  margin-bottom: 40px;
  box-shadow: var(--shadow-card);
`;

const WidgetTitle = styled.h3`
  font-size: 1.2rem;
  margin-bottom: 20px;
  color: var(--color-heading);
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

const CVPreview = styled.div`
  border: 1px solid var(--color-border);
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s;
  background-color: white;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  box-shadow: var(--shadow-soft);
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-medium);
  }
  
  img {
    width: 100%;
    height: auto;
    display: block;
  }
`;

const CVOverlay = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: rgba(93, 74, 138, 0.3);
  opacity: 0;
  transition: opacity 0.3s;
  
  &:hover {
    opacity: 1;
  }
  
  span {
    background-color: var(--color-primary-dark);
    color: var(--color-button-text);
    padding: 8px 16px;
    border-radius: 20px;
    font-weight: 600;
    box-shadow: var(--shadow-soft);
  }
`;

// Modal Components
const ModalBackdrop = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.75);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  padding: 20px;
`;

const ModalContent = styled.div`
  background-color: white;
  border-radius: 12px;
  max-width: 800px;
  width: 90%;
  height: 90%;
  position: relative;
  padding: 20px;
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
`;

const CloseButton = styled.button`
  position: absolute;
  top: 15px;
  right: 15px;
  background-color: white;
  color: var(--color-text);
  border: 1px solid var(--color-border);
  border-radius: 50%;
  width: 36px;
  height: 36px;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  transition: all 0.2s;
  z-index: 10;
  box-shadow: var(--shadow-soft);
  
  &:hover {
    background-color: var(--color-primary-light);
    color: var(--color-primary-dark);
    transform: rotate(90deg);
  }
`;

const CVContainer = styled.div`
  width: 100%;
  height: 100%;
  padding: 20px;
  overflow-y: auto;
  font-family: var(--font-sans);
  line-height: 1.6;
  color: var(--color-text);
`;

const CVHeader = styled.div`
  text-align: center;
  margin-bottom: 30px;
`;

const CVName = styled.h2`
  font-size: 2rem;
  color: var(--color-heading);
  margin-bottom: 12px;
  font-family: var(--font-heading);
`;

const CVContact = styled.div`
  margin-top: 15px;
  line-height: 1.5;
`;

const CVSection = styled.div`
  margin-bottom: 25px;
`;

const CVSectionTitle = styled.h3`
  font-size: 1.3rem;
  color: var(--color-primary-dark);
  margin-bottom: 12px;
  padding-bottom: 6px;
  border-bottom: 1px solid var(--color-border);
`;

const CVItem = styled.div`
  margin-bottom: 18px;
`;

const CVItemTitle = styled.div`
  font-weight: 600;
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  margin-bottom: 4px;
`;

const CVItemSubtitle = styled.div`
  font-style: italic;
  margin-bottom: 6px;
  color: var(--color-text-light);
`;

const CVList = styled.ul`
  list-style-type: disc;
  padding-left: 20px;
  margin-top: 6px;
  
  li {
    margin-bottom: 4px;
  }
`;

const DownloadButton = styled.a`
  position: absolute;
  bottom: 20px;
  right: 20px;
  background-color: var(--color-primary-dark);
  color: var(--color-button-text);
  border: none;
  border-radius: 20px;
  padding: 10px 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s;
  text-decoration: none;
  z-index: 10;
  font-weight: 600;
  box-shadow: var(--shadow-soft);
  
  &:hover {
    background-color: var(--color-primary);
    transform: translateY(-2px);
    box-shadow: var(--shadow-medium);
  }
  
  i {
    margin-right: 8px;
  }
`;

// PDF styles
const PDFContainer = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px;
  position: relative;
`;

const PDFDocumentContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-grow: 1;
  overflow: auto;
  
  .react-pdf__Document {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  
  .react-pdf__Page {
    margin-bottom: 10px;
    box-shadow: 0 0 8px rgba(0, 0, 0, 0.2);
  }
  
  .react-pdf__Page__canvas {
    max-width: 100%;
    height: auto !important;
  }
`;

const PDFLoader = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 200px;
  width: 100%;
  color: var(--color-text-light);
  
  i {
    font-size: 36px;
    margin-bottom: 15px;
    color: var(--color-primary);
  }
`;

const PaginationControls = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 15px;
  margin-bottom: 15px;
  gap: 10px;
`;

const PageButton = styled.button`
  background-color: white;
  border: 1px solid var(--color-border);
  border-radius: 4px;
  padding: 5px 10px;
  cursor: pointer;
  transition: all 0.2s;
  
  &:hover {
    background-color: var(--color-primary-light);
    color: var(--color-primary-dark);
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    
    &:hover {
      background-color: white;
      color: inherit;
    }
  }
`;

const PageCounter = styled.span`
  display: flex;
  align-items: center;
  padding: 0 10px;
  font-size: 14px;
`;

const ToggleViewButton = styled.button`
  position: absolute;
  top: 15px;
  left: 15px;
  background-color: white;
  color: var(--color-text);
  border: 1px solid var(--color-border);
  border-radius: 20px;
  padding: 6px 12px;
  font-size: 0.85rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
  z-index: 10;
  font-weight: 500;
  box-shadow: var(--shadow-soft);
  
  &:hover {
    background-color: var(--color-primary-light);
    color: var(--color-primary-dark);
  }
  
  i {
    margin-right: 5px;
  }
`;

const Home = () => {
  const [showCVModal, setShowCVModal] = useState(false);
  const [numPages, setNumPages] = useState<number | null>(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [isPdfLoading, setIsPdfLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'pdf' | 'text'>('pdf');

  // Reset states when modal opens
  useEffect(() => {
    if (showCVModal) {
      setPageNumber(1);
      setIsPdfLoading(true);
    }
  }, [showCVModal]);

  function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
    setNumPages(numPages);
    setIsPdfLoading(false);
  }

  function changePage(offset: number) {
    setPageNumber(prevPageNumber => prevPageNumber + offset);
  }

  function previousPage() {
    changePage(-1);
  }

  function nextPage() {
    changePage(1);
  }

  function toggleViewMode() {
    setViewMode(prevMode => prevMode === 'pdf' ? 'text' : 'pdf');
  }

  return (
    <HomeContainer>
      <Hero>
        <Title>Welcome to My Digital Portfolio</Title>
        <Subtitle>
          Explore my projects, skills, and experiences through an interactive showcase
          that includes a unique game-based navigation experience.
        </Subtitle>
        <HeroButtons>
          <Button to="/game">
            <i className="fas fa-gamepad" style={{ marginRight: '8px' }}></i> Play Interactive Game
          </Button>
          <SecondaryButton to="/about">About Me</SecondaryButton>
        </HeroButtons>
      </Hero>
      
      <MainContent>
        <FeaturedSection>
          <SectionTitle>Featured Projects</SectionTitle>
          
          <ArticlesList>
            <Article>
              <ArticleImage>
                <ArticleOverlay style={{ 
                  backgroundImage: `url('https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')` 
                }} />
                <IconContainer>
                  <i className="fab fa-discord"></i>
                </IconContainer>
              </ArticleImage>
              <ArticleContent>
                <ArticleTitle>Discord Bot Using LLM API</ArticleTitle>
                <ArticleDescription>
                  A Discord bot using GPT APIs with natural language processing, image generation, mathematical reasoning, and OCR capabilities to enhance user interactions.
                </ArticleDescription>
                <ReadMoreLink to="/project1">
                  Read Case Study <i className="fas fa-arrow-right"></i>
                </ReadMoreLink>
              </ArticleContent>
            </Article>
            
            <Article>
              <ArticleImage>
                <ArticleOverlay style={{ 
                  backgroundImage: `url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')` 
                }} />
                <IconContainer>
                  <i className="fas fa-users"></i>
                </IconContainer>
              </ArticleImage>
              <ArticleContent>
                <ArticleTitle>Zone AI – Social Media for Students</ArticleTitle>
                <ArticleDescription>
                  A social media platform for students with AI-powered study tools. Features include video/audio calls, note-taking, calendar, file management and Moodle API integration.
                </ArticleDescription>
                <ReadMoreLink to="/project2">
                  Read Case Study <i className="fas fa-arrow-right"></i>
                </ReadMoreLink>
              </ArticleContent>
            </Article>
          </ArticlesList>
        </FeaturedSection>
        
        <Sidebar>
          <SidebarWidget>
            <WidgetTitle>My Curriculum Vitae</WidgetTitle>
            <CVPreview onClick={() => setShowCVModal(true)}>
              <img src={cvThumbnail} alt="CV Preview" />
              <CVOverlay>
                <span>View CV</span>
              </CVOverlay>
            </CVPreview>
          </SidebarWidget>
          

        </Sidebar>
      </MainContent>
      
      {showCVModal && (
        <ModalBackdrop onClick={() => setShowCVModal(false)}>
          <ModalContent onClick={(e) => e.stopPropagation()}>
            <CloseButton onClick={() => setShowCVModal(false)}>
              <i className="fas fa-times"></i>
            </CloseButton>
            
            <ToggleViewButton onClick={toggleViewMode}>
              <i className={`fas fa-${viewMode === 'pdf' ? 'file-alt' : 'file-pdf'}`}></i>
              {viewMode === 'pdf' ? 'Text View' : 'PDF View'}
            </ToggleViewButton>
            
            {viewMode === 'pdf' ? (
              <PDFContainer>
                <PDFDocumentContainer>
                  {isPdfLoading && (
                    <PDFLoader>
                      <i className="fas fa-spinner fa-spin"></i>
                      <p>Loading PDF...</p>
                    </PDFLoader>
                  )}
                  
                  <Document
                    file={cvFile}
                    onLoadSuccess={onDocumentLoadSuccess}
                    loading={
                      <PDFLoader>
                        <i className="fas fa-spinner fa-spin"></i>
                        <p>Loading PDF...</p>
                      </PDFLoader>
                    }
                    error={
                      <PDFLoader>
                        <i className="fas fa-exclamation-triangle"></i>
                        <p>Error loading PDF. Please try again later.</p>
                      </PDFLoader>
                    }
                  >
                    <Page
                      pageNumber={pageNumber}
                      renderTextLayer={false}
                      renderAnnotationLayer={false}
                      scale={1.2}
                    />
                  </Document>
                </PDFDocumentContainer>
                
                {!isPdfLoading && numPages && numPages > 1 && (
                  <PaginationControls>
                    <PageButton 
                      onClick={previousPage} 
                      disabled={pageNumber <= 1}
                    >
                      <i className="fas fa-chevron-left"></i> Previous
                    </PageButton>
                    
                    <PageCounter>
                      Page {pageNumber} of {numPages}
                    </PageCounter>
                    
                    <PageButton 
                      onClick={nextPage} 
                      disabled={pageNumber >= numPages}
                    >
                      Next <i className="fas fa-chevron-right"></i>
                    </PageButton>
                  </PaginationControls>
                )}
                
                <DownloadButton href={cvFile} download="Chems_Ennajari_CV.pdf">
                  <i className="fas fa-download"></i> Download CV
                </DownloadButton>
              </PDFContainer>
            ) : (
              <CVContainer>
                <CVHeader>
                  <CVName>CHEMS-EDDOHA ENNAJARI</CVName>
                  <CVContact>
                    <p>https://resume-chems.replit.app/</p>
                    <p>514-699-6205 | chems.ennajari@gmail.com</p>
                    <p>linkedin.com/in/chems-eddoha-ennajari</p>
                  </CVContact>
                </CVHeader>
                
                <CVSection>
                  <CVSectionTitle>Education</CVSectionTitle>
                  <CVList>
                    <li>Bachelor's in Computer Science, University of Montreal, Montreal (Expected May 2025)</li>
                    <li>High School Diploma: Math-Computer Science, CNED, France (Obtained June 2021)</li>
                  </CVList>
                </CVSection>
                
                <CVSection>
                  <CVSectionTitle>Professional Experience</CVSectionTitle>
                  <CVItem>
                    <CVItemTitle>
                      <span>Computer Science Research Internship</span>
                      <span>University of Montreal, Montreal</span>
                    </CVItemTitle>
                    <CVItemSubtitle>June 2023 - July 2023</CVItemSubtitle>
                    <CVList>
                      <li>Assisted researchers by finding and summarizing articles.</li>
                      <li>Provided valuable ideas and improved my research skills.</li>
                    </CVList>
                  </CVItem>
                  
                  <CVItem>
                    <CVItemTitle>
                      <span>Technical Support</span>
                      <span>University of Montreal, Montreal</span>
                    </CVItemTitle>
                    <CVItemSubtitle>January 2022 - December 2022</CVItemSubtitle>
                    <CVList>
                      <li>Handled network connection issues by performing necessary checks.</li>
                      <li>Configured and set up new equipment by conducting functionality tests.</li>
                    </CVList>
                  </CVItem>
                </CVSection>
                
                <CVSection>
                  <CVSectionTitle>Technical Skills</CVSectionTitle>
                  <CVList>
                    <li>Programming Languages: Python, C, Java, JavaScript, HTML/CSS, SQL/NoSQL, R, Haskell</li>
                    <li>Technologies and Tools: Visual Studio, Linux, SQL, GIT, Office 365 Suite</li>
                    <li>Other Skills: Algorithms, Data Manipulation, Model Fine-Tuning and Deployment, Open Source LLM Models, RAG</li>
                  </CVList>
                </CVSection>
                
                <CVSection>
                  <CVSectionTitle>Personal Projects</CVSectionTitle>
                  <CVItem>
                    <CVItemTitle>
                      <span>Discord Bot Using LLM API</span>
                      <span>Winter 2023</span>
                    </CVItemTitle>
                    <CVList>
                      <li>Developed a Discord bot using GPT-3.5/GPT-4 API.</li>
                      <li>Fine-tuned and deployed the model; processing images, PDFs, audio, Excel files, and all UTF-8 files.</li>
                      <li>Implemented commands: !t2i (image generation), !wa (WolframAlpha API for better mathematical reasoning), !mp (Mathpix API for better recognition of chemical structures and mathematical equations with OCR).</li>
                      <li>Gained 2M views, featured on Reddit with thousands of student requests to use the bot.</li>
                      <li>Integrated Google OCR API.</li>
                    </CVList>
                  </CVItem>
                  
                  <CVItem>
                    <CVItemTitle>
                      <span>Zone AI – Social Media Project for Students</span>
                      <span>Summer 2023 - present</span>
                    </CVItemTitle>
                    <CVList>
                      <li>Launched a social media platform focused on students.</li>
                      <li>Integrated AI tools for study assistance and deployment.</li>
                      <li>Used Next.js, Node.js, React, JavaScript, Python, Tailwind, Firestore.</li>
                      <li>Features: video/audio calls, note-taking, calendar, file manager, text communication.</li>
                      <li>Integrated with Moodle API for course assistance.</li>
                    </CVList>
                  </CVItem>
                </CVSection>
                
                <CVSection>
                  <CVSectionTitle>Languages</CVSectionTitle>
                  <CVList>
                    <li>French: Proficient (C2)</li>
                    <li>English: Proficient (C2)</li>
                    <li>Arabic: Proficient (C2)</li>
                    <li>Korean: Beginner (A1)</li>
                  </CVList>
                </CVSection>
                
                <DownloadButton href={cvFile} download="Chems_Ennajari_CV.pdf">
                  <i className="fas fa-download"></i> Download CV
                </DownloadButton>
              </CVContainer>
            )}
          </ModalContent>
        </ModalBackdrop>
      )}
    </HomeContainer>
  );
};

export default Home;
