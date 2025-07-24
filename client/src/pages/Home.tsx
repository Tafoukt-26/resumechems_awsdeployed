import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import BackgroundPattern from '../components/BackgroundPattern';
import { useDeviceDetection } from '../hooks/useDeviceDetection';
import DeviceAwareComponent from '../components/DeviceAwareComponent';
import cvThumbnail from '../assets/images/cv_thumbnail.png';
import cvFileEn from '../assets/files/cv_chems_en.pdf';
import cvFileFr from '../assets/files/cv_chems_fr.pdf';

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
  position: relative;
  z-index: 1;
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
  position: relative;
  z-index: 1;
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
  background-color: var(--color-background);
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

// Removed ArticleImage, ArticleOverlay, and IconContainer styles as they're no longer needed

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
  padding: 8px;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-medium);
  }
  
  img {
    width: 100%;
    max-height: 400px;
    object-fit: contain;
    display: block;
  }
`;

const CVOverlay = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: rgba(29, 70, 143, 0.5);
  opacity: 0;
  transition: opacity 0.3s;
  
  &:hover {
    opacity: 1;
  }
  
  span {
    background-color: white;
    color: var(--color-primary-dark);
    padding: 8px 16px;
    border-radius: 20px;
    font-weight: 600;
    box-shadow: var(--shadow-soft);
    border: 1px solid var(--color-primary);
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

const PDFFrame = styled.iframe`
  width: 100%;
  height: 100%;
  border: none;
  border-radius: 8px;
  overflow: hidden;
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

const LanguageToggleButton = styled.button`
  position: absolute;
  top: 15px;
  left: 120px;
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
  
  &.active {
    background-color: var(--color-primary);
    color: white;
  }
`;

const Home = () => {
  const [showCVModal, setShowCVModal] = useState(false);
  const [isPdfLoading, setIsPdfLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'pdf' | 'text'>('pdf');
  const [language, setLanguage] = useState<'en' | 'fr'>('en');
  
  // Device detection
  const deviceInfo = useDeviceDetection();

  // Reset states when modal opens
  useEffect(() => {
    if (showCVModal) {
      setIsPdfLoading(true);
    }
  }, [showCVModal]);

  function toggleViewMode() {
    setViewMode(prevMode => prevMode === 'pdf' ? 'text' : 'pdf');
  }

  function toggleLanguage() {
    setLanguage(prevLang => prevLang === 'en' ? 'fr' : 'en');
  }

  // Get the appropriate CV file based on language
  const currentCvFile = language === 'en' ? cvFileEn : cvFileFr;

  return (
    <HomeContainer>
      <Hero>
        <BackgroundPattern />
        <Title>Welcome to My Digital Portfolio</Title>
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
            
            <LanguageToggleButton onClick={toggleLanguage} className={language === 'en' ? 'active' : ''}>
              EN
            </LanguageToggleButton>
            
            <LanguageToggleButton 
              onClick={toggleLanguage} 
              className={language === 'fr' ? 'active' : ''}
              style={{ left: '180px' }}
            >
              FR
            </LanguageToggleButton>
            
            {viewMode === 'pdf' ? (
              <PDFContainer>
                <PDFFrame 
                  src={currentCvFile}
                  title="CV PDF Viewer"
                  onLoad={() => setIsPdfLoading(false)}
                />
                {isPdfLoading && (
                  <PDFLoader>
                    <i className="fas fa-spinner fa-spin"></i>
                    <p>Loading PDF...</p>
                  </PDFLoader>
                )}
                
                <DownloadButton href={currentCvFile} download={`Chems_Ennajari_CV_${language.toUpperCase()}.pdf`}>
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
                
                {language === 'en' ? (
                  <>
                    <CVSection>
                      <CVSectionTitle>Education</CVSectionTitle>
                      <CVList>
                        <li>Bachelor's in Computer Science, University of Montreal, Montreal (Expected August 2025)</li>
                        <li>High School Diploma: Math-Computer Science, CNED, France (Obtained June 2021)</li>
                      </CVList>
                    </CVSection>
                    
                    <CVSection>
                      <CVSectionTitle>Professional Experience</CVSectionTitle>
                      <CVItem>
                        <CVItemTitle>
                          <span>Multi-Agent Chatbot Research Project</span>
                          <span>University of Montreal, Montreal</span>
                        </CVItemTitle>
                        <CVItemSubtitle>May 2025 - Present</CVItemSubtitle>
                        <CVList>
                          <li>Architected a next-generation conversational AI system using multi-agent paradigm with specialized agents for context analysis, data retrieval, intent strategy, and response building.</li>
                          <li>Implemented Model Context Protocol (MCP) integration for standardized AI-system interactions with external tools and data sources.</li>
                          <li>Built modular architecture using Next.js, TypeScript, any LLM model, and NoSql Database (Firebase).</li>
                          <li>Developed advanced NLP pipeline with multi-step reasoning for complex queries and real-time course search capabilities.</li>
                        </CVList>
                      </CVItem>
                      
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
                      
                      <CVItem>
                        <CVItemTitle>
                          <span>Cashier (Part-time)</span>
                          <span>Couche-Tard, Montreal</span>
                        </CVItemTitle>
                        <CVItemSubtitle>September 2022 - September 2024</CVItemSubtitle>
                        <CVList>
                          <li>Developed strong communication and multitasking abilities. Delivered exceptional customer service by efficiently resolving concerns and maintaining positive interactions with diverse clientele.</li>
                        </CVList>
                      </CVItem>
                    </CVSection>
                    
                    <CVSection>
                      <CVSectionTitle>Technical Skills</CVSectionTitle>
                      <CVList>
                        <li>Programming Languages: Python, C, Java, JavaScript, HTML/CSS, SQL/NoSQL, R, Haskell, TypeScript</li>
                        <li>Technologies and Tools: Visual Studio, Linux, SQL, GIT, Office 365 Suite, Next.js, React, Node.js, MongoDB</li>
                        <li>Other Skills: Algorithms, Data Manipulation, Model Fine-Tuning and Deployment, Open Source LLM Models, RAG, Multi-Agent Architecture, Model Context Protocol (MCP)</li>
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
                        <li>French: Native (C2)</li>
                        <li>English: Fluent (C2)</li>
                        <li>Arabic: Native (C2)</li>
                        <li>Korean: Basic (A1)</li>
                      </CVList>
                    </CVSection>
                  </>
                ) : (
                  <>
                    <CVSection>
                      <CVSectionTitle>Formation</CVSectionTitle>
                      <CVList>
                        <li>Baccalauréat en Informatique, Université de Montréal, Montréal (Prévu août 2025)</li>
                        <li>Baccalauréat : Mathématiques-Informatique, CNED, France (Obtenu juin 2021)</li>
                      </CVList>
                    </CVSection>
                    
                    <CVSection>
                      <CVSectionTitle>Expérience Professionnelle</CVSectionTitle>
                      <CVItem>
                        <CVItemTitle>
                          <span>Projet de Recherche : Chatbot Multi-Agents</span>
                          <span>Université de Montréal, Montréal</span>
                        </CVItemTitle>
                        <CVItemSubtitle>Mai 2025 - Actuellement</CVItemSubtitle>
                        <CVList>
                          <li>Conception d'un système d'IA conversationnelle de nouvelle génération utilisant un paradigme multi-agents avec des agents spécialisés pour l'analyse de contexte, la récupération de données, la stratégie d'intention et la construction de réponses.</li>
                          <li>Implémentation de l'intégration Model Context Protocol (MCP) pour des interactions standardisées IA-système avec des outils et sources de données externes.</li>
                          <li>Construction d'une architecture modulaire utilisant Next.js, TypeScript, tout modèle LLM, et base de données NoSQL (Firebase).</li>
                          <li>Développement d'un pipeline NLP avancé avec raisonnement multi-étapes pour les requêtes complexes et capacités de recherche de cours en temps réel.</li>
                        </CVList>
                      </CVItem>
                      
                      <CVItem>
                        <CVItemTitle>
                          <span>Stage de Recherche en Informatique</span>
                          <span>Université de Montréal, Montréal</span>
                        </CVItemTitle>
                        <CVItemSubtitle>Juin 2023 - Juillet 2023</CVItemSubtitle>
                        <CVList>
                          <li>Assistance aux chercheurs en trouvant et résumant des articles.</li>
                          <li>Fourniture d'idées précieuses et amélioration de mes compétences en recherche.</li>
                        </CVList>
                      </CVItem>
                      
                      <CVItem>
                        <CVItemTitle>
                          <span>Support Technique</span>
                          <span>Université de Montréal, Montréal</span>
                        </CVItemTitle>
                        <CVItemSubtitle>Janvier 2022 - Décembre 2022</CVItemSubtitle>
                        <CVList>
                          <li>Gestion des problèmes de connexion réseau en effectuant les vérifications nécessaires.</li>
                          <li>Configuration et installation de nouveaux équipements en effectuant des tests de fonctionnalité.</li>
                        </CVList>
                      </CVItem>
                      
                      <CVItem>
                        <CVItemTitle>
                          <span>Caissier (Temps partiel)</span>
                          <span>Couche-Tard, Montréal</span>
                        </CVItemTitle>
                        <CVItemSubtitle>Septembre 2022 - Septembre 2024</CVItemSubtitle>
                        <CVList>
                          <li>Développé de solides compétences en communication et en multitâche. Fourni un service client exceptionnel en résolvant efficacement les préoccupations et en maintenant des interactions positives avec une clientèle diversifiée.</li>
                        </CVList>
                      </CVItem>
                    </CVSection>
                    
                    <CVSection>
                      <CVSectionTitle>Compétences Techniques</CVSectionTitle>
                      <CVList>
                        <li>Langages de Programmation : Python, C, Java, JavaScript, HTML/CSS, SQL/NoSQL, R, Haskell, TypeScript</li>
                        <li>Technologies et Outils : Visual Studio, Linux, SQL, GIT, Suite Office 365, Next.js, React, Node.js, MongoDB</li>
                        <li>Autres Compétences : Algorithmes, Manipulation de Données, Ajustement et Déploiement de Modèles, Modèles LLM Open Source, RAG, Architecture Multi-Agents, Model Context Protocol (MCP)</li>
                      </CVList>
                    </CVSection>
                    
                    <CVSection>
                      <CVSectionTitle>Projets Personnels</CVSectionTitle>
                      <CVItem>
                        <CVItemTitle>
                          <span>Bot Discord Utilisant l'API LLM</span>
                          <span>Hiver 2023</span>
                        </CVItemTitle>
                        <CVList>
                          <li>Développement d'un bot Discord utilisant l'API GPT-3.5/GPT-4.</li>
                          <li>Ajustement et déploiement du modèle ; traitement d'images, PDFs, audio, fichiers Excel, et tous les fichiers UTF-8.</li>
                          <li>Implémentation de commandes : !t2i (génération d'images), !wa (API WolframAlpha pour un meilleur raisonnement mathématique), !mp (API Mathpix pour une meilleure reconnaissance des structures chimiques et équations mathématiques avec OCR).</li>
                          <li>Obtention de 2M de vues, mis en avant sur Reddit avec des milliers de demandes d'étudiants pour utiliser le bot.</li>
                          <li>Intégration de l'API Google OCR.</li>
                        </CVList>
                      </CVItem>
                      
                      <CVItem>
                        <CVItemTitle>
                          <span>Zone AI – Projet de Réseau Social pour Étudiants</span>
                          <span>Été 2023 - présent</span>
                        </CVItemTitle>
                        <CVList>
                          <li>Lancement d'une plateforme de réseau social axée sur les étudiants.</li>
                          <li>Intégration d'outils IA pour l'assistance aux études et le déploiement.</li>
                          <li>Utilisation de Next.js, Node.js, React, JavaScript, Python, Tailwind, Firestore.</li>
                          <li>Fonctionnalités : appels vidéo/audio, prise de notes, calendrier, gestionnaire de fichiers, communication textuelle.</li>
                          <li>Intégration avec l'API Moodle pour l'assistance aux cours.</li>
                        </CVList>
                      </CVItem>
                    </CVSection>
                    
                    <CVSection>
                      <CVSectionTitle>Langues</CVSectionTitle>
                      <CVList>
                        <li>Français : Langue maternelle (C2)</li>
                        <li>Anglais : Courant (C2)</li>
                        <li>Arabe : Langue maternelle (C2)</li>
                        <li>Coréen : Débutant (A1)</li>
                      </CVList>
                    </CVSection>
                  </>
                )}
                
                <CVSection>
                  <CVSectionTitle>Professional Experience</CVSectionTitle>
                  <CVItem>
                    <CVItemTitle>
                      <span>Multi-Agent Chatbot Research Project</span>
                      <span>University of Montreal, Montreal</span>
                    </CVItemTitle>
                    <CVItemSubtitle>May 2025 - Present</CVItemSubtitle>
                    <CVList>
                      <li>Architected a next-generation conversational AI system using multi-agent paradigm with specialized agents for context analysis, data retrieval, intent strategy, and response building.</li>
                      <li>Implemented Model Context Protocol (MCP) integration for standardized AI-system interactions with external tools and data sources.</li>
                      <li>Built modular architecture using Next.js, TypeScript, any LLM model, and NoSql Database (Firebase).</li>
                      <li>Developed advanced NLP pipeline with multi-step reasoning for complex queries and real-time course search capabilities.</li>
                    </CVList>
                  </CVItem>
                  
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
                  
                  <CVItem>
                    <CVItemTitle>
                      <span>Cashier (Part-time)</span>
                      <span>Couche-Tard, Montreal</span>
                    </CVItemTitle>
                    <CVItemSubtitle>September 2022 - September 2024</CVItemSubtitle>
                    <CVList>
                      <li>Developed strong communication and multitasking abilities. Delivered exceptional customer service by efficiently resolving concerns and maintaining positive interactions with diverse clientele.</li>
                    </CVList>
                  </CVItem>
                </CVSection>
                
                <CVSection>
                  <CVSectionTitle>Technical Skills</CVSectionTitle>
                  <CVList>
                    <li>Programming Languages: Python, C, Java, JavaScript, HTML/CSS, SQL/NoSQL, R, Haskell, TypeScript</li>
                    <li>Technologies and Tools: Visual Studio, Linux, SQL, GIT, Office 365 Suite, Next.js, React, Node.js, MongoDB</li>
                    <li>Other Skills: Algorithms, Data Manipulation, Model Fine-Tuning and Deployment, Open Source LLM Models, RAG, Multi-Agent Architecture, Model Context Protocol (MCP)</li>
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
                    <li>French: Native (C2)</li>
                    <li>English: Fluent (C2)</li>
                    <li>Arabic: Native (C2)</li>
                    <li>Korean: Basic (A1)</li>
                  </CVList>
                </CVSection>
                
                <DownloadButton href={currentCvFile} download={`Chems_Ennajari_CV_${language.toUpperCase()}.pdf`}>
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
