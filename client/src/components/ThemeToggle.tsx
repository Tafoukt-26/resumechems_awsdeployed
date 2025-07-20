import React from 'react';
import styled from 'styled-components';
import { useTheme } from '../contexts/ThemeContext';

const ToggleButton = styled.button`
  background: none;
  border: 2px solid var(--color-border);
  border-radius: 50%;
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  color: var(--color-text);
  font-size: 18px;
  position: relative;
  overflow: hidden;
  
  &:hover {
    border-color: var(--color-primary);
    background-color: var(--color-primary);
    color: var(--color-button-text);
    transform: scale(1.05);
  }
  
  &:active {
    transform: scale(0.95);
  }
  
  @media (max-width: 768px) {
    width: 40px;
    height: 40px;
    font-size: 16px;
  }
`;

const IconWrapper = styled.div<{ $isVisible: boolean }>`
  position: absolute;
  transition: all 0.3s ease;
  opacity: ${props => props.$isVisible ? 1 : 0};
  transform: ${props => props.$isVisible ? 'scale(1) rotate(0deg)' : 'scale(0.8) rotate(180deg)'};
`;

const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <ToggleButton
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
      title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      <IconWrapper $isVisible={theme === 'light'}>
        🌙
      </IconWrapper>
      <IconWrapper $isVisible={theme === 'dark'}>
        ☀️
      </IconWrapper>
    </ToggleButton>
  );
};

export default ThemeToggle;