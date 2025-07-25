import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { useTheme } from '../contexts/ThemeContext';

const GameContainer = styled.div<{ $isLight: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 20px;
  background: ${props => props.$isLight ? '#E5D9F2' : '#2d1b3d'};
  color: ${props => props.$isLight ? '#6B46C1' : '#b19cd9'};
  font-family: 'Orbitron', monospace;
  overflow: hidden;
  gap: 40px;
  
  @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&display=swap');
  
  @media (max-width: 1024px) {
    flex-direction: column;
    gap: 20px;
  }
`;

const InstructionsPanel = styled.div<{ $isLight: boolean }>`
  background: ${props => props.$isLight ? '#F5EFFF' : '#1a0d2e'};
  border: 3px solid ${props => props.$isLight ? '#CDC1FF' : '#b19cd9'};
  border-radius: 15px;
  padding: 25px;
  max-width: 300px;
  box-shadow: 0 0 20px ${props => props.$isLight ? 'rgba(205, 193, 255, 0.3)' : 'rgba(177, 156, 217, 0.3)'};
  
  h2 {
    color: ${props => props.$isLight ? '#7C3AED' : '#e6d6ff'};
    font-size: 18px;
    margin-bottom: 20px;
    text-transform: uppercase;
    letter-spacing: 1px;
  }
  
  @media (max-width: 1024px) {
    max-width: 100%;
    order: 2;
  }
`;

const InstructionItem = styled.div<{ $isLight: boolean }>`
  display: flex;
  align-items: flex-start;
  margin-bottom: 15px;
  padding: 12px;
  background: ${props => props.$isLight ? 'rgba(229, 217, 242, 0.3)' : 'rgba(45, 27, 61, 0.5)'};
  border-left: 3px solid ${props => props.$isLight ? '#CDC1FF' : '#b19cd9'};
  border-radius: 5px;
  
  span {
    font-size: 18px;
    margin-right: 10px;
    min-width: 25px;
  }
  
  div {
    flex: 1;
    
    strong {
      color: ${props => props.$isLight ? '#7C3AED' : '#e6d6ff'};
      display: block;
      margin-bottom: 4px;
      font-size: 12px;
    }
    
    p {
      font-size: 11px;
      line-height: 1.3;
      color: ${props => props.$isLight ? '#6B46C1' : '#b19cd9'};
      margin: 0;
    }
  }
`;

const GameSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const MobileControls = styled.div<{ $isLight: boolean }>`
  display: none;
  margin-top: 20px;
  
  @media (max-width: 768px) {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: repeat(3, 1fr);
    gap: 8px;
    width: 150px;
    height: 150px;
  }
`;

const ControlButton = styled.button<{ $isLight: boolean; $position: string }>`
  background: ${props => props.$isLight ? '#CDC1FF' : '#b19cd9'};
  border: 2px solid ${props => props.$isLight ? '#7C3AED' : '#e6d6ff'};
  color: ${props => props.$isLight ? '#7C3AED' : '#1a0d2e'};
  border-radius: 8px;
  font-size: 18px;
  font-weight: bold;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
  font-family: 'Orbitron', monospace;
  
  ${props => {
    switch(props.$position) {
      case 'up': return 'grid-column: 2; grid-row: 1;';
      case 'left': return 'grid-column: 1; grid-row: 2;';
      case 'right': return 'grid-column: 3; grid-row: 2;';
      case 'down': return 'grid-column: 2; grid-row: 3;';
      default: return '';
    }
  }}
  
  &:active {
    transform: scale(0.95);
    background: ${props => props.$isLight ? '#7C3AED' : '#e6d6ff'};
    color: ${props => props.$isLight ? '#F5EFFF' : '#1a0d2e'};
  }
  
  &:hover {
    opacity: 0.8;
  }
`;



const GameWrapper = styled.div<{ $isLight: boolean }>`
  background: ${props => props.$isLight ? '#F5EFFF' : '#1a0d2e'};
  border: 4px solid ${props => props.$isLight ? '#CDC1FF' : '#b19cd9'};
  border-radius: 20px;
  padding: 20px;
  text-align: center;
  box-shadow: 0 0 30px ${props => props.$isLight ? '#CDC1FF' : '#b19cd9'};
  position: relative;
`;

const NokiaHeader = styled.div`
  font-size: 14px;
  font-weight: 700;
  margin-bottom: 10px;
  text-transform: uppercase;
  letter-spacing: 2px;
`;

const ScoreDisplay = styled.div`
  font-size: 16px;
  margin-bottom: 15px;
  font-weight: 900;
`;

const GrowthMessage = styled.div`
  color: #90ee90;
  font-size: 12px;
  margin-bottom: 5px;
  opacity: 0;
  
  &.show {
    animation: growthAnim 2s ease-out;
  }
  
  @keyframes growthAnim {
    0% { opacity: 0; transform: translateY(10px); }
    20% { opacity: 1; transform: translateY(0); }
    80% { opacity: 1; transform: translateY(0); }
    100% { opacity: 0; transform: translateY(-10px); }
  }
`;

const GameCanvas = styled.canvas<{ $isLight: boolean }>`
  background: ${props => props.$isLight ? '#F5EFFF' : '#0f0620'};
  border: 2px solid ${props => props.$isLight ? '#CDC1FF' : '#b19cd9'};
  display: block;
  margin: 0 auto;
  image-rendering: pixelated;
`;

const Instructions = styled.div`
  margin-top: 15px;
  font-size: 12px;
  opacity: 0.8;
  max-width: 400px;
`;

const ProjectPopup = styled.div<{ show: boolean; $isLight: boolean }>`
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: ${props => props.$isLight ? '#F5EFFF' : '#1a0d2e'};
  border: 3px solid ${props => props.$isLight ? '#CDC1FF' : '#b19cd9'};
  border-radius: 10px;
  padding: 20px;
  max-width: 500px;
  z-index: 1000;
  box-shadow: 0 0 50px ${props => props.$isLight ? '#CDC1FF' : '#b19cd9'};
  display: ${props => props.show ? 'block' : 'none'};
  animation: ${props => props.show ? 'popupAppear 0.3s ease-out' : 'none'};
  
  @keyframes popupAppear {
    from {
      opacity: 0;
      transform: translate(-50%, -50%) scale(0.8);
    }
    to {
      opacity: 1;
      transform: translate(-50%, -50%) scale(1);
    }
  }
  
  h3 {
    color: ${props => props.$isLight ? '#7C3AED' : '#e6d6ff'};
    margin-bottom: 10px;
    font-size: 18px;
    text-transform: uppercase;
  }
  
  p {
    font-size: 12px;
    line-height: 1.4;
    margin-bottom: 8px;
    color: ${props => props.$isLight ? '#6B46C1' : '#b19cd9'};
  }
`;

const TechStack = styled.div<{ $isLight: boolean }>`
  color: ${props => props.$isLight ? '#CDC1FF' : '#d4b5ff'};
  font-size: 10px;
  margin-top: 10px;
  font-style: italic;
`;

const CloseButton = styled.button<{ $isLight: boolean }>`
  background: transparent;
  border: 1px solid ${props => props.$isLight ? '#CDC1FF' : '#b19cd9'};
  color: ${props => props.$isLight ? '#CDC1FF' : '#b19cd9'};
  padding: 8px 16px;
  margin-top: 15px;
  cursor: pointer;
  font-family: 'Orbitron', monospace;
  text-transform: uppercase;
  font-size: 10px;
  transition: all 0.2s;
  
  &:hover {
    background: ${props => props.$isLight ? '#CDC1FF' : '#b19cd9'};
    color: ${props => props.$isLight ? '#F5EFFF' : '#1a0d2e'};
  }
`;

const VictoryScreen = styled.div<{ show: boolean; $isLight: boolean }>`
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: ${props => props.$isLight ? '#F5EFFF' : '#1a0d2e'};
  border: 4px solid ${props => props.$isLight ? '#CDC1FF' : '#b19cd9'};
  border-radius: 15px;
  padding: 30px;
  text-align: center;
  z-index: 1001;
  display: ${props => props.show ? 'block' : 'none'};
  box-shadow: 0 0 60px ${props => props.$isLight ? '#CDC1FF' : '#b19cd9'};
  animation: ${props => props.show ? 'victory 0.5s ease-out' : 'none'};
  
  @keyframes victory {
    from {
      opacity: 0;
      transform: translate(-50%, -50%) scale(0.5);
    }
    to {
      opacity: 1;
      transform: translate(-50%, -50%) scale(1);
    }
  }
  
  h2 {
    font-size: 24px;
    margin-bottom: 15px;
    color: ${props => props.$isLight ? '#7C3AED' : '#e6d6ff'};
    text-transform: uppercase;
  }
  
  p {
    color: ${props => props.$isLight ? '#6B46C1' : '#b19cd9'};
  }
`;

const RestartButton = styled.button<{ $isLight: boolean }>`
  background: transparent;
  border: 2px solid ${props => props.$isLight ? '#CDC1FF' : '#b19cd9'};
  color: ${props => props.$isLight ? '#CDC1FF' : '#b19cd9'};
  padding: 12px 24px;
  margin: 10px;
  cursor: pointer;
  font-family: 'Orbitron', monospace;
  text-transform: uppercase;
  font-size: 12px;
  transition: all 0.3s;
  
  &:hover {
    background: ${props => props.$isLight ? '#CDC1FF' : '#b19cd9'};
    color: ${props => props.$isLight ? '#F5EFFF' : '#1a0d2e'};
  }
`;

// Project data matching your original Snake game
const projects = [
  {
    name: "Discord AI Assistant Bot",
    description: "Multi-functional Discord bot powered by OpenAI and other AI services. Features file processing, OCR capabilities, and mathematical problem-solving with 500+ upvotes on Reddit.",
    tech: "Python • Discord.py • OpenAI API • Google Cloud Vision • Mathpix • Wolfram Alpha",
    symbol: "★"
  },
  {
    name: "Zone AI - Social Media for Students", 
    description: "Innovative social media platform designed for students with AI integration. Features video/audio calls, note-taking, schedule management, and Moodle integration.",
    tech: "Next.js • Node.js • React • Python • Tailwind CSS • Firestore • Moodle API",
    symbol: "◆"
  },
  {
    name: "CycleCompass AI",
    description: "AI-powered period tracking application with personalized predictions and comprehensive health analytics. Uses machine learning for cycle predictions and pattern recognition.",
    tech: "Next.js 15 • React 19 • TypeScript • Firebase • Firestore • Tailwind CSS • Framer Motion",
    symbol: "❖"
  },
  {
    name: "MediTrack Healthcare Platform",
    description: "Healthcare analytics platform for disease tracking and real-time insights for medical professionals. Features bilingual support and enterprise-grade security.",
    tech: "React.js • TypeScript • Firebase • Express.js • Tailwind CSS • Chart.js • Firestore",
    symbol: "♦"
  },
  {
    name: "Multi-Agent Chatbot",
    description: "Modular AI framework with pluggable architecture built on Model Context Protocol (MCP). Features specialized agents for context, data retrieval, and response building.",
    tech: "Next.js 14 • TypeScript • OpenAI GPT-4 • MCP • Multi-Agent Architecture • MongoDB",
    symbol: "⬟"
  }
];

const GameWorld = () => {
  const navigate = useNavigate();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const [score, setScore] = useState(0);
  const [snakeLength, setSnakeLength] = useState(1);
  const [currentProject, setCurrentProject] = useState<any>(null);
  const [showPopup, setShowPopup] = useState(false);
  const [showVictory, setShowVictory] = useState(false);
  const [growthClass, setGrowthClass] = useState('');
  
  const isLightMode = theme === 'light';
  
  // Game state refs
  const gameStateRef = useRef({
    snake: [{ x: 10, y: 7 }], // Start within canvas bounds (400/20=20, 300/20=15)
    food: { x: 0, y: 0 },
    score: 0,
    currentProject: 0,
    gameRunning: true,
    gameCompleted: false,
    gridSize: 20,
    tileCount: 20 // This is now unused, kept for compatibility
  });

  const showGrowthEffect = () => {
    setGrowthClass('show');
    setTimeout(() => setGrowthClass(''), 2000);
  };

  // Get current theme colors
  const getThemeColors = () => {
    if (isLightMode) {
      return {
        canvasBg: '#F5EFFF',
        gridColor: '#E0D5F0',
        snakeHead: '#7C3AED',
        snakeBody: 'rgba(124, 58, 237, 0.8)',
        foodColor: 'rgba(203, 193, 255, 0.9)',
        glowColor: '#CDC1FF',
        textColor: '#7C3AED'
      };
    } else {
      return {
        canvasBg: '#0f0620',
        gridColor: '#2a1a3a',
        snakeHead: '#e6d6ff',
        snakeBody: 'rgba(177, 156, 217, 0.8)',
        foodColor: 'rgba(212, 181, 255, 0.9)',
        glowColor: '#d4b5ff',
        textColor: '#ffffff'
      };
    }
  };

  const generateFood = () => {
    const { snake } = gameStateRef.current;
    const canvasWidth = 400;
    const canvasHeight = 300;
    const gridSize = 20;
    const maxX = Math.floor(canvasWidth / gridSize);
    const maxY = Math.floor(canvasHeight / gridSize);
    
    let newFood: { x: number; y: number };
    do {
      newFood = {
        x: Math.floor(Math.random() * maxX),
        y: Math.floor(Math.random() * maxY)
      };
    } while (snake.some(segment => segment.x === newFood.x && segment.y === newFood.y));
    
    gameStateRef.current.food = newFood;
  };

  const drawGame = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const { snake, food, currentProject, gameCompleted, gridSize } = gameStateRef.current;
    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;
    const maxX = Math.floor(canvasWidth / gridSize);
    const maxY = Math.floor(canvasHeight / gridSize);
    const colors = getThemeColors();
    
    // Clear canvas with theme-appropriate background
    ctx.fillStyle = colors.canvasBg;
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);
    
    // Draw grid lines based on actual canvas dimensions
    ctx.strokeStyle = colors.gridColor;
    ctx.lineWidth = 0.5;
    for (let i = 0; i <= maxX; i++) {
      ctx.beginPath();
      ctx.moveTo(i * gridSize, 0);
      ctx.lineTo(i * gridSize, canvasHeight);
      ctx.stroke();
    }
    for (let i = 0; i <= maxY; i++) {
      ctx.beginPath();
      ctx.moveTo(0, i * gridSize);
      ctx.lineTo(canvasWidth, i * gridSize);
      ctx.stroke();
    }
    
    // Draw snake with theme colors
    snake.forEach((segment, index) => {
      const brightness = Math.max(0.4, 1 - (index * 0.1));
      
      if (index === 0) {
        ctx.fillStyle = colors.snakeHead;
      } else {
        // Parse the rgba color and adjust alpha for brightness
        const bodyColor = colors.snakeBody.replace(/[\d\.]+\)$/g, `${brightness})`);
        ctx.fillStyle = bodyColor;
      }
      
      ctx.fillRect(segment.x * gridSize + 1, segment.y * gridSize + 1, gridSize - 2, gridSize - 2);
      
      // Add eyes to head with contrasting color
      if (index === 0) {
        ctx.fillStyle = colors.canvasBg;
        const eyeSize = 3;
        const headCenterX = segment.x * gridSize + gridSize / 2;
        const headCenterY = segment.y * gridSize + gridSize / 2;
        
        ctx.fillRect(headCenterX - 4, headCenterY - 3, eyeSize, eyeSize);
        ctx.fillRect(headCenterX + 1, headCenterY - 3, eyeSize, eyeSize);
      }
    });
    
    // Draw food with theme colors
    if (currentProject < projects.length && !gameCompleted) {
      const pulseIntensity = 0.7 + 0.3 * Math.sin(Date.now() * 0.008);
      const glowIntensity = 0.5 + 0.5 * Math.sin(Date.now() * 0.012);
      
      // Draw outer glow effect
      ctx.shadowColor = colors.glowColor;
      ctx.shadowBlur = 8 * glowIntensity;
      const outerFoodColor = colors.foodColor.replace(/[\d\.]+\)$/g, `${pulseIntensity * 0.3})`);
      ctx.fillStyle = outerFoodColor;
      ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize, gridSize);
      
      // Draw inner background
      ctx.shadowBlur = 0;
      const innerFoodColor = colors.foodColor.replace(/[\d\.]+\)$/g, `${pulseIntensity})`);
      ctx.fillStyle = innerFoodColor;
      ctx.fillRect(food.x * gridSize + 3, food.y * gridSize + 3, gridSize - 6, gridSize - 6);
      
      // Draw elegant project symbol with enhanced typography
      ctx.shadowColor = colors.textColor;
      ctx.shadowBlur = 3;
      ctx.fillStyle = colors.textColor;
      ctx.font = '16px serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(
        projects[currentProject].symbol,
        food.x * gridSize + gridSize/2,
        food.y * gridSize + gridSize/2
      );
      
      // Reset shadow effects
      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;
    }
  };

  const moveSnake = (newDx: number, newDy: number) => {
    if (!gameStateRef.current.gameRunning) return;
    
    const { snake, food } = gameStateRef.current;
    const canvasWidth = 400;
    const canvasHeight = 300;
    const gridSize = 20;
    const maxX = Math.floor(canvasWidth / gridSize);
    const maxY = Math.floor(canvasHeight / gridSize);
    
    const head = { x: snake[0].x + newDx, y: snake[0].y + newDy };
    
    // Boundary check - ensure snake stays within canvas bounds
    if (head.x < 0 || head.x >= maxX || head.y < 0 || head.y >= maxY) return;
    
    // Self collision check
    for (let segment of snake) {
      if (head.x === segment.x && head.y === segment.y) return;
    }
    
    // Valid move
    snake.unshift(head);
    
    // Check food collision
    if (head.x === food.x && head.y === food.y) {
      const newScore = gameStateRef.current.score + 1;
      gameStateRef.current.score = newScore;
      setScore(newScore);
      setSnakeLength(snake.length);
      showGrowthEffect();
      
      // Show project popup
      setCurrentProject(projects[gameStateRef.current.currentProject]);
      setShowPopup(true);
      gameStateRef.current.gameRunning = false;
      
      gameStateRef.current.currentProject++;
      
      if (gameStateRef.current.currentProject < projects.length) {
        generateFood();
      } else {
        gameStateRef.current.gameCompleted = true;
      }
    } else {
      snake.pop();
    }
    
    drawGame();
  };

  const closePopup = () => {
    setShowPopup(false);
    
    if (gameStateRef.current.gameCompleted) {
      setTimeout(() => {
        setShowVictory(true);
      }, 500);
    } else {
      gameStateRef.current.gameRunning = true;
      drawGame();
    }
  };

  const handleMobileControl = (direction: string) => {
    switch (direction) {
      case 'up':
        moveSnake(0, -1);
        break;
      case 'down':
        moveSnake(0, 1);
        break;
      case 'left':
        moveSnake(-1, 0);
        break;
      case 'right':
        moveSnake(1, 0);
        break;
    }
  };

  const restartGame = () => {
    gameStateRef.current = {
      snake: [{ x: 10, y: 7 }], // Start within canvas bounds
      food: { x: 0, y: 0 },
      score: 0,
      currentProject: 0,
      gameRunning: true,
      gameCompleted: false,
      gridSize: 20,
      tileCount: 20
    };
    setScore(0);
    setSnakeLength(1);
    setShowVictory(false);
    generateFood();
    drawGame();
  };

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (!gameStateRef.current.gameRunning) return;
      
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault();
      }
      
      switch (e.key) {
        case 'ArrowUp':
          moveSnake(0, -1);
          break;
        case 'ArrowDown':
          moveSnake(0, 1);
          break;
        case 'ArrowLeft':
          moveSnake(-1, 0);
          break;
        case 'ArrowRight':
          moveSnake(1, 0);
          break;
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    
    // Initialize game
    generateFood();
    drawGame();
    
    return () => {
      document.removeEventListener('keydown', handleKeyPress);
    };
  }, []);

  // Redraw game when theme changes
  useEffect(() => {
    console.log('Theme changed to:', theme, 'isLightMode:', isLightMode);
    drawGame();
  }, [theme]);

  return (
    <GameContainer $isLight={isLightMode}>
      <InstructionsPanel $isLight={isLightMode}>
        <h2>Snake Game</h2>
        
        <InstructionItem $isLight={isLightMode}>
          <span></span>
          <div>
            <strong>OBJECTIVE</strong>
            <p>Eating all the prizes</p>
          </div>
        </InstructionItem>

        <InstructionItem $isLight={isLightMode}>
          <span>↑</span>
          <div>
            <strong>MOVE UP</strong>
            <p>Press up arrow key</p>
          </div>
        </InstructionItem>

        <InstructionItem $isLight={isLightMode}>
          <span>↓</span>
          <div>
            <strong>MOVE DOWN</strong>
            <p>Press down arrow key</p>
          </div>
        </InstructionItem>

        <InstructionItem $isLight={isLightMode}>
          <span>←</span>
          <div>
            <strong>MOVE LEFT</strong>
            <p>Press left arrow key</p>
          </div>
        </InstructionItem>

        <InstructionItem $isLight={isLightMode}>
          <span>→</span>
          <div>
            <strong>MOVE RIGHT</strong>
            <p>Press right arrow key</p>
          </div>
        </InstructionItem>

        <InstructionItem $isLight={isLightMode}>
          <span>📱</span>
          <div>
            <strong>MOBILE CONTROLS</strong>
            <p>Touch controls appear on mobile devices</p>
          </div>
        </InstructionItem>
      </InstructionsPanel>

      <GameSection>
        <GameWrapper $isLight={isLightMode}>
          <NokiaHeader>CHEMS-EDDOHA'S PORTFOLIO</NokiaHeader>
          <ScoreDisplay>Projects Collected: {score}/5</ScoreDisplay>
          <GrowthMessage className={growthClass}>🐍 Snake grew longer! +1 segment</GrowthMessage>
          <GameCanvas ref={canvasRef} width="400" height="300" $isLight={isLightMode} />
          <Instructions>
            <strong>Snake Length: {snakeLength} segments</strong>
          </Instructions>
        </GameWrapper>
        
        <MobileControls $isLight={isLightMode}>
          <ControlButton 
            $isLight={isLightMode} 
            $position="up" 
            onClick={() => handleMobileControl('up')}
          >
            ↑
          </ControlButton>
          <ControlButton 
            $isLight={isLightMode} 
            $position="left" 
            onClick={() => handleMobileControl('left')}
          >
            ←
          </ControlButton>
          <ControlButton 
            $isLight={isLightMode} 
            $position="right" 
            onClick={() => handleMobileControl('right')}
          >
            →
          </ControlButton>
          <ControlButton 
            $isLight={isLightMode} 
            $position="down" 
            onClick={() => handleMobileControl('down')}
          >
            ↓
          </ControlButton>
        </MobileControls>
      </GameSection>

      <ProjectPopup show={showPopup} $isLight={isLightMode}>
        {currentProject && (
          <>
            <h3>{currentProject.name}</h3>
            <p>{currentProject.description}</p>
            <TechStack $isLight={isLightMode}>{currentProject.tech}</TechStack>
            <CloseButton onClick={closePopup} $isLight={isLightMode}>
              {gameStateRef.current.currentProject >= projects.length ? 'Complete Portfolio!' : 'Continue Game'}
            </CloseButton>
          </>
        )}
      </ProjectPopup>

      <VictoryScreen show={showVictory} $isLight={isLightMode}>
        <h2>🎉 Mission Complete!</h2>
        <p>You've explored all my projects!</p>
        <p>Ready to learn more about my work?</p>
        <p><strong>Final Snake Length: {snakeLength} segments</strong></p>
        <RestartButton onClick={restartGame} $isLight={isLightMode}>Play Again</RestartButton>
        <RestartButton onClick={() => window.open('mailto:chems.ennajari@gmail.com', '_blank')} $isLight={isLightMode}>
          Contact Me
        </RestartButton>
      </VictoryScreen>
    </GameContainer>
  );
};

export default GameWorld;
