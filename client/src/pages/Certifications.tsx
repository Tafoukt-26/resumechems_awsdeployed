import styled from 'styled-components';
import BackgroundPattern from '../components/BackgroundPattern';
import { useTheme } from '../contexts/ThemeContext';

const PageContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  font-family: 'Nunito Sans', sans-serif;

  @media (min-width: 768px) {
    padding: 40px 30px;
  }
`;

const PageHeader = styled.div`
  position: relative;
  text-align: center;
  margin-bottom: 60px;
  padding-bottom: 40px;
  border-bottom: 1px solid var(--color-border);
  overflow: hidden;
`;

const PageTitle = styled.h1`
  position: relative;
  z-index: 1;
  font-size: 2.5rem;
  color: var(--color-heading);
  margin-bottom: 16px;
  font-family: 'Playfair Display', serif;
`;

const PageSubtitle = styled.p`
  position: relative;
  z-index: 1;
  font-size: 1.2rem;
  color: var(--color-text-light);
  font-family: 'Nunito Sans', sans-serif;
  max-width: 800px;
  margin: 0 auto;
  line-height: 1.6;
`;

const TimelineContainer = styled.div`
  position: relative;
  max-width: 900px;
  margin: 0 auto;
  padding: 20px 0;

  &::before {
    content: '';
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    top: 0;
    bottom: 0;
    width: 3px;
    background: linear-gradient(180deg, var(--color-primary) 0%, var(--color-primary-dark) 100%);
    border-radius: 2px;
  }

  @media (max-width: 768px) {
    &::before {
      left: 20px;
    }
  }
`;

const TimelineItem = styled.div<{ $side: 'left' | 'right' }>`
  display: flex;
  justify-content: ${props => props.$side === 'left' ? 'flex-start' : 'flex-end'};
  padding: 20px 0;
  position: relative;
  width: 100%;

  @media (max-width: 768px) {
    justify-content: flex-start;
    padding-left: 50px;
  }
`;

const TimelineDot = styled.div<{ $status: 'completed' | 'ongoing' }>`
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: ${props => props.$status === 'completed'
    ? 'var(--color-primary)'
    : 'transparent'};
  border: 3px solid var(--color-primary);
  z-index: 2;
  top: 32px;

  ${props => props.$status === 'ongoing' && `
    animation: pulse 2s ease-in-out infinite;
  `}

  @keyframes pulse {
    0%, 100% { box-shadow: 0 0 0 0 rgba(139, 92, 246, 0.4); }
    50% { box-shadow: 0 0 0 8px rgba(139, 92, 246, 0); }
  }

  @media (max-width: 768px) {
    left: 20px;
  }
`;

const CertCard = styled.div<{ $side: 'left' | 'right' }>`
  width: 42%;
  background-color: var(--color-accent);
  border-radius: 12px;
  padding: 28px;
  box-shadow: var(--shadow-soft);
  border: 1px solid var(--color-border);
  transition: all 0.3s ease;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    top: 30px;
    ${props => props.$side === 'left' ? 'right: -10px;' : 'left: -10px;'}
    width: 0;
    height: 0;
    border-top: 10px solid transparent;
    border-bottom: 10px solid transparent;
    ${props => props.$side === 'left'
      ? 'border-left: 10px solid var(--color-accent);'
      : 'border-right: 10px solid var(--color-accent);'}
  }

  &:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-medium);
    border-color: var(--color-primary);
  }

  @media (max-width: 768px) {
    width: 100%;

    &::after {
      left: -10px;
      right: auto;
      border-left: none;
      border-right: 10px solid var(--color-accent);
    }
  }
`;

const CertIcon = styled.div`
  width: 50px;
  height: 50px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  margin-bottom: 16px;
  background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%);
  color: white;
`;

const CertTitle = styled.h3`
  font-size: 1.3rem;
  color: var(--color-heading);
  margin-bottom: 8px;
  font-family: 'Playfair Display', serif;
  font-weight: 600;
`;

const CertIssuer = styled.p`
  font-size: 1rem;
  color: var(--color-primary);
  font-weight: 600;
  margin-bottom: 12px;
`;

const CertDate = styled.span`
  display: inline-block;
  font-size: 0.85rem;
  color: var(--color-text-light);
  background-color: var(--color-background);
  padding: 4px 12px;
  border-radius: 20px;
  border: 1px solid var(--color-border);
  margin-bottom: 14px;
`;

const StatusTag = styled.span<{ $status: 'completed' | 'ongoing' }>`
  display: inline-block;
  font-size: 0.8rem;
  font-weight: 600;
  padding: 4px 12px;
  border-radius: 20px;
  margin-left: 8px;
  background: ${props => props.$status === 'completed'
    ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
    : 'linear-gradient(135deg, #8B5CF6 0%, #A855F7 100%)'};
  color: white;
`;

const CertDescription = styled.p`
  font-size: 0.95rem;
  color: var(--color-text);
  line-height: 1.7;
  margin-top: 12px;
`;

const SkillTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 16px;
`;

const SkillTag = styled.span`
  font-size: 0.8rem;
  padding: 4px 10px;
  border-radius: 15px;
  background-color: var(--color-background);
  color: var(--color-text);
  border: 1px solid var(--color-border);
  font-weight: 500;
`;

const CourseList = styled.ul`
  margin-top: 14px;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const CourseItem = styled.li`
  font-size: 0.85rem;
  color: var(--color-text);
  padding: 6px 12px;
  background-color: var(--color-background);
  border-radius: 8px;
  border: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  gap: 8px;

  &::before {
    content: '▸';
    color: var(--color-primary);
    font-weight: 700;
  }
`;

const certifications = [
  {
    title: 'Yoga Teacher Training — 200hr Foundation',
    issuer: 'Naada Yoga (Yoga Alliance Certified)',
    date: 'October 2025 - Ongoing',
    status: 'ongoing' as const,
    icon: '🧘',
    description: 'In-studio 200-hour Foundation program at Naada Yoga, Montreal. A bilingual Yoga Alliance certified training designed to make the deeper aspects of yoga accessible to people of all ages and abilities. Curriculum covers 4 intensive modules with 80+ hours of lecture and practice.',
    skills: ['Yoga Alliance RYT-200', 'Asana', 'Anatomy', 'Philosophy', 'Teaching Methodology', 'Accessibility', 'Mindfulness'],
    courses: [
      'NYTT 201 — Accessible Asana: Foundations, Methods, and Practice',
      'NYTT 202 — Functional Anatomy: Biomechanics of Movement',
      'NYTT 203 — Progressive Asana: Beyond the Basics',
      'NYTT 204 — Yoga Philosophy: History and Culture',
    ],
  },
  {
    title: 'Google: Deploy and Manage Generative AI Models',
    issuer: 'Google Cloud Skills',
    date: 'January 2026 - Ongoing',
    status: 'ongoing' as const,
    icon: '🤖',
    description: 'Comprehensive learning path covering MLOps for generative AI, model evaluation with Vertex AI, responsible AI practices (fairness, bias, interpretability, transparency, privacy & safety), AI security, and Model Armor for securing AI deployments. 7 courses totaling 18+ hours of training.',
    skills: ['MLOps', 'Vertex AI', 'Generative AI', 'Responsible AI', 'Model Evaluation', 'AI Security', 'Model Armor', 'Google Cloud'],
    courses: [
      'MLOps for Generative AI',
      'MLOps with Vertex AI: Model Evaluation',
      'Responsible AI: Fairness & Bias',
      'Responsible AI: Interpretability & Transparency',
      'Responsible AI: Privacy & Safety',
      'Introduction to Security in the World of AI',
      'Model Armor: Securing AI Deployments',
    ],
  },
  {
    title: 'AWS Certification',
    issuer: 'Amazon Web Services',
    date: 'February 2026',
    status: 'completed' as const,
    icon: '☁️',
    description: 'Amazon Web Services certification demonstrating proficiency in cloud services, architecture, and deployment strategies within the AWS ecosystem.',
    skills: ['AWS', 'Cloud Architecture', 'DevOps', 'Serverless', 'Infrastructure'],
  },
];

const Certifications = () => {
  const { isDarkMode } = useTheme();

  return (
    <PageContainer>
      <PageHeader>
        <BackgroundPattern />
        <PageTitle>Certifications</PageTitle>
        <PageSubtitle>
          Professional certifications and training programs that complement my technical skills
          and demonstrate continuous learning and growth.
        </PageSubtitle>
      </PageHeader>

      <TimelineContainer>
        {certifications.map((cert, index) => {
          const side = index % 2 === 0 ? 'left' : 'right';
          return (
            <TimelineItem key={index} $side={side}>
              <TimelineDot $status={cert.status} />
              <CertCard $side={side}>
                <CertIcon>{cert.icon}</CertIcon>
                <CertTitle>{cert.title}</CertTitle>
                <CertIssuer>{cert.issuer}</CertIssuer>
                <div>
                  <CertDate>{cert.date}</CertDate>
                  <StatusTag $status={cert.status}>
                    {cert.status === 'completed' ? 'Completed' : 'In Progress'}
                  </StatusTag>
                </div>
                <CertDescription>{cert.description}</CertDescription>
                {'courses' in cert && cert.courses && (
                  <CourseList>
                    {cert.courses.map((course, i) => (
                      <CourseItem key={i}>{course}</CourseItem>
                    ))}
                  </CourseList>
                )}
                <SkillTags>
                  {cert.skills.map((skill, i) => (
                    <SkillTag key={i}>{skill}</SkillTag>
                  ))}
                </SkillTags>
              </CertCard>
            </TimelineItem>
          );
        })}
      </TimelineContainer>
    </PageContainer>
  );
};

export default Certifications;
