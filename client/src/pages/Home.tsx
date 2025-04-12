import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import cvThumbnail from '../assets/images/cv_thumbnail.png';
import cvFile from '../assets/files/cv_chems_en.pdf';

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

const Home = () => {
  const [showCVModal, setShowCVModal] = useState(false);
  const [isPdfLoading, setIsPdfLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'pdf' | 'text'>('pdf');

  // Reset states when modal opens
  useEffect(() => {
    if (showCVModal) {
      setIsPdfLoading(true);
    }
  }, [showCVModal]);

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
                <PDFFrame 
                  src={cvFile}
                  title="CV PDF Viewer"
                  onLoad={() => setIsPdfLoading(false)}
                />
                {isPdfLoading && (
                  <PDFLoader>
                    <i className="fas fa-spinner fa-spin"></i>
                    <p>Loading PDF...</p>
                  </PDFLoader>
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
                  <CVSectionTitle>Formation</CVSectionTitle>
                  <CVList>
                    <li>Baccalauréat en Informatique, Université de Montréal, Montréal (Prévu en Mai 2025)</li>
                    <li>Bac: Math-Info, CNED, France (Obtention en Juin 2021)</li>
                  </CVList>
                </CVSection>
                
                <CVSection>
                  <CVSectionTitle>Expérience Professionnelle</CVSectionTitle>
                  <CVItem>
                    <CVItemTitle>
                      <span>Stage en recherche en informatique</span>
                      <span>Université de Montréal, Montréal</span>
                    </CVItemTitle>
                    <CVItemSubtitle>Juin 2023 - Juillet 2023</CVItemSubtitle>
                    <CVList>
                      <li>Assisté les chercheurs en trouvant et en résumant des articles.</li>
                      <li>Offert des idées précieuses et amélioré mes compétences en recherche.</li>
                    </CVList>
                  </CVItem>
                  
                  <CVItem>
                    <CVItemTitle>
                      <span>Assistance technique</span>
                      <span>Université de Montréal, Montréal</span>
                    </CVItemTitle>
                    <CVItemSubtitle>Janvier 2022 - Décembre 2022</CVItemSubtitle>
                    <CVList>
                      <li>Prendre en charge les problèmes de connexion au réseau en effectuant les vérifications nécessaires.</li>
                      <li>Configurer et mettre en place les nouveaux équipements en réalisant des tests de fonctionnement.</li>
                    </CVList>
                  </CVItem>
                </CVSection>
                
                <CVSection>
                  <CVSectionTitle>Compétences Techniques</CVSectionTitle>
                  <CVList>
                    <li>Langages de Programmation: Python, C, Java, JavaScript, HTML/CSS, SQL/NoSQL, R, Haskell</li>
                    <li>Technologies et Outils: Visual Studio, Linux, SQL, GIT, Office 360 Suite</li>
                    <li>Autres compétences: Algorithmes, Manipulation des données, Affinage et Déploiement de Modèles, modèles LLM open source, RAG</li>
                  </CVList>
                </CVSection>
                
                <CVSection>
                  <CVSectionTitle>Projets Personnels</CVSectionTitle>
                  <CVItem>
                    <CVItemTitle>
                      <span>Discord Bot Using LLM API</span>
                      <span>hiver 2023</span>
                    </CVItemTitle>
                    <CVList>
                      <li>Développé un bot Discord utilisant GPT-3.5/GPT-4 API.</li>
                      <li>Fine-Tuning et déploiement du modèle; traitement des images, PDF, audios, fichiers Excel, et tous les fichiers en UTF-8.</li>
                      <li>Implémentation des commandes: !t2i (génération d'image), !wa (API WolframAlpha pour de meilleurs raisonnements mathématiques), !mp (API Mathpix pour une meilleure reconnaissance des structures chimiques et des équations mathématiques en OCR).</li>
                      <li>Acquis 2M de vues, présenté sur Reddit avec des milliers de demandes d'étudiants pour utiliser le bot.</li>
                      <li>Intégré Google OCR API.</li>
                    </CVList>
                  </CVItem>
                  
                  <CVItem>
                    <CVItemTitle>
                      <span>Zone AI – Social Media Project for Students</span>
                      <span>été 2023 - présent</span>
                    </CVItemTitle>
                    <CVList>
                      <li>Lancé une plateforme de réseaux sociaux axée sur les étudiants.</li>
                      <li>Intégré des outils d'IA pour l'assistance aux études et le déploiement.</li>
                      <li>Utilisé Next.js, Node.js, React, JavaScript, Python, Tailwind, Firestore.</li>
                      <li>Fonctionnalités: appel vidéo/audio, prise de notes, agenda, gestionnaire de fichiers, communication textuelle.</li>
                      <li>Intégré avec l'API Moodle pour l'assistance aux cours.</li>
                    </CVList>
                  </CVItem>
                </CVSection>
                
                <CVSection>
                  <CVSectionTitle>Langues</CVSectionTitle>
                  <CVList>
                    <li>Français: Expérimenté (C2)</li>
                    <li>Anglais: Expérimenté (C2)</li>
                    <li>Arabe: Expérimenté (C2)</li>
                    <li>Korean: Débutante (A1)</li>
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
