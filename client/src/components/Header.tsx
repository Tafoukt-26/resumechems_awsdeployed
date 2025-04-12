import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styled from 'styled-components';

const HeaderContainer = styled.header`
  background-color: var(--color-background);
  border-bottom: 1px solid var(--color-border);
  padding: 20px 0;
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: var(--shadow-soft);
`;

const HeaderContent = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  max-width: 1200px;
  margin: 0 auto;
  
  @media (max-width: 768px) {
    flex-direction: column;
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
  display: flex;
  gap: 10px;
  
  @media (max-width: 768px) {
    gap: 5px;
    width: 100%;
    justify-content: center;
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

const Header = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };
  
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
        
        <Nav className="desktop-nav">
          <NavLink to="/" $active={location.pathname === '/'}>Home</NavLink>
          <NavLink to="/game" $active={location.pathname === '/game'}>Play Game</NavLink>
          <NavLink to="/project1" $active={location.pathname === '/project1'}>Discord Bot</NavLink>
          <NavLink to="/project2" $active={location.pathname === '/project2'}>Zone AI</NavLink>
          <NavLink to="/about" $active={location.pathname === '/about'}>About Me</NavLink>
        </Nav>
        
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
            <NavLink 
              to="/project1" 
              $active={location.pathname === '/project1'} 
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Discord Bot
            </NavLink>
            <NavLink 
              to="/project2" 
              $active={location.pathname === '/project2'} 
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Zone AI
            </NavLink>
            <NavLink 
              to="/about" 
              $active={location.pathname === '/about'} 
              onClick={() => setIsMobileMenuOpen(false)}
            >
              About Me
            </NavLink>
          </Nav>
        </MobileMenu>
      </HeaderContent>
    </HeaderContainer>
  );
};

export default Header;
