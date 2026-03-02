import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import ThemeToggle from './ThemeToggle';

const HeaderContainer = styled.header`
  background-color: var(--color-background);
  border-bottom: 1px solid var(--color-border);
  padding: 20px 0;
  position: -webkit-sticky;
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: var(--shadow-soft);
  -webkit-transform: translateZ(0);
  transform: translateZ(0);
  width: 100%;
  box-sizing: border-box;
`;

const HeaderContent = styled.div`
  display: -webkit-flex;
  display: flex;
  -webkit-justify-content: space-between;
  justify-content: space-between;
  -webkit-align-items: center;
  align-items: center;
  padding: 0 20px;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
  box-sizing: border-box;
  
  @media (max-width: 768px) {
    -webkit-flex-direction: column;
    flex-direction: column;
    gap: 15px;
  }
  
  /* LinkedIn browser specific overrides */
  .linkedin-context & {
    width: 100% !important;
    max-width: 100% !important;
    padding: 0 10px !important;
    margin: 0 !important;
  }
`;

const RightSection = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  
  @media (max-width: 768px) {
    gap: 15px;
  }
`;

const Logo = styled.div`
  font-family: 'Playfair Display', serif;
  font-size: 24px;
  font-weight: 600;
  letter-spacing: -0.01em;

  a {
    color: var(--color-heading);
    text-decoration: none;
    transition: all 0.3s;
    border-bottom: none;
    
    &:hover {
      color: var(--color-primary-dark);
      border-bottom: none;
    }
  }
`;

const Nav = styled.nav`
  display: -webkit-flex;
  display: flex;
  gap: 10px;
  
  @media (max-width: 768px) {
    gap: 5px;
    width: 100%;
    -webkit-justify-content: center;
    justify-content: center;
    -webkit-flex-wrap: wrap;
    flex-wrap: wrap;
  }
`;

const NavLink = styled(Link)<{ $active?: boolean }>`
  color: ${props => props.$active ? 'var(--color-button-text)' : 'var(--color-text)'};
  background-color: ${props => props.$active ? 'var(--color-primary-dark)' : 'transparent'};
  font-size: 17px;
  padding: 8px 16px;
  border-radius: 20px;
  transition: all 0.2s;
  text-decoration: none;
  font-weight: ${props => props.$active ? '600' : '500'};
  border-bottom: none;
  
  &:hover {
    color: ${props => props.$active ? 'var(--color-button-text)' : 'var(--color-button-text)'};
    background-color: ${props => props.$active ? 'var(--color-primary-dark)' : 'var(--color-primary)'};
    text-decoration: none;
    border-bottom: none;
  }
  
  &[href="/about"] {
    border: 1px solid var(--color-primary);
    
    &:hover {
      border-color: var(--color-primary-dark);
    }
  }
  
  @media (max-width: 768px) {
    font-size: 15px;
    padding: 6px 12px;
  }
`;

const MobileMenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  color: var(--color-text);
  font-size: 24px;
  cursor: pointer;
  padding: 5px;
  
  @media (max-width: 576px) {
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;

const MobileMenu = styled.div<{ $isOpen: boolean }>`
  display: none;
  
  @media (max-width: 576px) {
    display: ${props => props.$isOpen ? 'block' : 'none'};
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background-color: var(--color-background);
    padding: 15px;
    box-shadow: var(--shadow-medium);
    border-top: 1px solid var(--color-border);
    
    nav {
      flex-direction: column;
      align-items: center;
      
      a {
        width: 100%;
        text-align: center;
        margin-bottom: 10px;
      }
    }
  }
`;

const DropdownContainer = styled.div`
  position: relative;
  display: inline-block;
`;

const DropdownButton = styled.button<{ $active?: boolean }>`
  color: ${props => props.$active ? 'var(--color-button-text)' : 'var(--color-text)'};
  background-color: ${props => props.$active ? 'var(--color-primary-dark)' : 'transparent'};
  font-size: 17px;
  padding: 8px 16px;
  border-radius: 20px;
  transition: all 0.2s;
  text-decoration: none;
  font-weight: ${props => props.$active ? '600' : '500'};
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 5px;
  
  &:hover {
    color: var(--color-button-text);
    background-color: var(--color-primary);
  }
  
  @media (max-width: 768px) {
    font-size: 15px;
    padding: 6px 12px;
  }
`;

const DropdownMenu = styled.div<{ $isOpen: boolean }>`
  position: absolute;
  top: 100%;
  left: 0;
  background-color: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  box-shadow: var(--shadow-medium);
  min-width: 180px;
  z-index: 1000;
  opacity: ${props => props.$isOpen ? '1' : '0'};
  visibility: ${props => props.$isOpen ? 'visible' : 'hidden'};
  transform: translateY(${props => props.$isOpen ? '0' : '-10px'});
  transition: all 0.2s ease;
  padding: 8px 0;
  margin-top: 5px;
`;

const DropdownItem = styled(Link)`
  display: block;
  padding: 10px 16px;
  color: var(--color-text);
  text-decoration: none;
  font-size: 15px;
  font-weight: 500;
  transition: all 0.2s;
  border-bottom: none;
  
  &:hover {
    background-color: var(--color-primary);
    color: var(--color-button-text);
    text-decoration: none;
    border-bottom: none;
  }
  
  &:last-child {
    border-bottom: none;
  }
`;

const MobileDropdownContainer = styled.div`
  width: 100%;
`;

const MobileDropdownButton = styled.button<{ $active?: boolean; $isOpen?: boolean }>`
  color: ${props => props.$active ? 'var(--color-button-text)' : 'var(--color-text)'};
  background-color: ${props => props.$active ? 'var(--color-primary-dark)' : 'transparent'};
  font-size: 15px;
  padding: 6px 12px;
  border-radius: 20px;
  transition: all 0.2s;
  font-weight: ${props => props.$active ? '600' : '500'};
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  width: 100%;
  margin-bottom: 10px;
  
  &:hover {
    color: var(--color-button-text);
    background-color: var(--color-primary);
  }
`;

const MobileDropdownMenu = styled.div<{ $isOpen: boolean }>`
  width: 100%;
  background-color: var(--color-accent);
  border-radius: 8px;
  margin-bottom: 10px;
  overflow: hidden;
  max-height: ${props => props.$isOpen ? '200px' : '0'};
  opacity: ${props => props.$isOpen ? '1' : '0'};
  transition: all 0.3s ease;
  
  a {
    display: block;
    padding: 8px 16px;
    margin: 0;
    border-radius: 0;
    width: auto;
    text-align: left;
    background-color: transparent;
    
    &:hover {
      background-color: var(--color-primary);
      color: var(--color-button-text);
    }
  }
`;

const Header = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProjectsDropdownOpen, setIsProjectsDropdownOpen] = useState(false);
  const [isMobileProjectsDropdownOpen, setIsMobileProjectsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };
  
  const toggleProjectsDropdown = () => {
    setIsProjectsDropdownOpen(!isProjectsDropdownOpen);
  };
  
  const toggleMobileProjectsDropdown = () => {
    setIsMobileProjectsDropdownOpen(!isMobileProjectsDropdownOpen);
  };
  
  const closeDropdown = () => {
    setIsProjectsDropdownOpen(false);
  };
  
  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        closeDropdown();
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  
  const isProjectActive = location.pathname === '/project1' || location.pathname === '/project2' || location.pathname === '/project3' || location.pathname === '/project4' || location.pathname === '/project5' || location.pathname === '/project6';
  
  return (
    <HeaderContainer>
      <HeaderContent>
        <Logo>
          <Link to="/">CHEMS-EDDOHA ENNAJARI</Link>
        </Logo>
        
        <MobileMenuButton onClick={toggleMobileMenu} aria-label="Toggle menu">
          {isMobileMenuOpen ? (
            <i className="fas fa-times"></i>
          ) : (
            <i className="fas fa-bars"></i>
          )}
        </MobileMenuButton>
        
        <RightSection>
          <Nav className="desktop-nav">
            <NavLink to="/" $active={location.pathname === '/'}>Home</NavLink>
            <NavLink to="/game" $active={location.pathname === '/game'}>Play Game</NavLink>
            
            <DropdownContainer ref={dropdownRef}>
              <DropdownButton 
                $active={isProjectActive}
                onClick={toggleProjectsDropdown}
                aria-expanded={isProjectsDropdownOpen}
              >
                Projects
                <i className={`fas fa-chevron-${isProjectsDropdownOpen ? 'up' : 'down'}`}></i>
              </DropdownButton>
              
              <DropdownMenu $isOpen={isProjectsDropdownOpen}>
                <DropdownItem 
                  to="/project1" 
                  onClick={closeDropdown}
                >
                  Discord Bot
                </DropdownItem>
                <DropdownItem 
                  to="/project2" 
                  onClick={closeDropdown}
                >
                  Zone AI
                </DropdownItem>
                <DropdownItem 
                  to="/project3" 
                  onClick={closeDropdown}
                >
                  CycleCompass AI
                </DropdownItem>
                <DropdownItem 
                  to="/project4" 
                  onClick={closeDropdown}
                >
                  MediTrack
                </DropdownItem>
                <DropdownItem 
                  to="/project5" 
                  onClick={closeDropdown}
                >
                  Multi-Agent Chatbot
                </DropdownItem>
                <DropdownItem 
                  to="/project6" 
                  onClick={closeDropdown}
                >
                  CV Tailor Pro
                </DropdownItem>
              </DropdownMenu>
            </DropdownContainer>
            
            <NavLink to="/certifications" $active={location.pathname === '/certifications'}>Certifications</NavLink>
            <NavLink to="/about" $active={location.pathname === '/about'}>About Me</NavLink>
          </Nav>
          
          <ThemeToggle />
        </RightSection>
        
        <MobileMenu $isOpen={isMobileMenuOpen}>
          <Nav>
            <NavLink 
              to="/" 
              $active={location.pathname === '/'} 
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </NavLink>
            <NavLink 
              to="/game" 
              $active={location.pathname === '/game'} 
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Play Game
            </NavLink>
            
            <MobileDropdownContainer>
              <MobileDropdownButton 
                $active={isProjectActive}
                $isOpen={isMobileProjectsDropdownOpen}
                onClick={toggleMobileProjectsDropdown}
              >
                Projects
                <i className={`fas fa-chevron-${isMobileProjectsDropdownOpen ? 'up' : 'down'}`}></i>
              </MobileDropdownButton>
              
              <MobileDropdownMenu $isOpen={isMobileProjectsDropdownOpen}>
                <NavLink 
                  to="/project1" 
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsMobileProjectsDropdownOpen(false);
                  }}
                >
                  Discord Bot
                </NavLink>
                <NavLink 
                  to="/project2" 
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsMobileProjectsDropdownOpen(false);
                  }}
                >
                  Zone AI
                </NavLink>
                <NavLink 
                  to="/project3" 
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsMobileProjectsDropdownOpen(false);
                  }}
                >
                  CycleCompass AI
                </NavLink>
                <NavLink 
                  to="/project4" 
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsMobileProjectsDropdownOpen(false);
                  }}
                >
                  MediTrack
                </NavLink>
                <NavLink 
                  to="/project5" 
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsMobileProjectsDropdownOpen(false);
                  }}
                >
                  Multi-Agent Chatbot
                </NavLink>
                <NavLink 
                  to="/project6" 
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsMobileProjectsDropdownOpen(false);
                  }}
                >
                  CV Tailor Pro
                </NavLink>
              </MobileDropdownMenu>
            </MobileDropdownContainer>
            
            <NavLink 
              to="/certifications" 
              $active={location.pathname === '/certifications'} 
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Certifications
            </NavLink>
            <NavLink 
              to="/about" 
              $active={location.pathname === '/about'} 
              onClick={() => setIsMobileMenuOpen(false)}
            >
              About Me
            </NavLink>
            
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '15px' }}>
              <ThemeToggle />
            </div>
          </Nav>
        </MobileMenu>
      </HeaderContent>
    </HeaderContainer>
  );
};

export default Header;
