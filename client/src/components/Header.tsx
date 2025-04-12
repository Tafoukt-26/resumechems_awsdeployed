import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styled from 'styled-components';

const HeaderContainer = styled.header`
  background-color: var(--color-background);
  border-bottom: 1px solid var(--color-border);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  position: sticky;
  top: 0;
  z-index: 100;
`;

const HeaderInner = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 15px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled.div`
  font-size: 26px;
  font-weight: bold;
  letter-spacing: 1px;

  a {
    color: var(--color-primary-light);
    text-decoration: none;
    transition: all 0.3s;
    display: flex;
    align-items: center;
    gap: 10px;

    &:hover {
      color: var(--color-accent-light);
    }
    
    &::before {
      content: '●';
      color: var(--color-primary);
      font-size: 14px;
    }
  }
`;

const Nav = styled.nav`
  display: flex;
  gap: 10px;

  @media (max-width: 768px) {
    display: none;
  }
`;

const MobileMenuButton = styled.button`
  display: none;
  background: transparent;
  border: none;
  color: var(--color-text);
  font-size: 24px;
  cursor: pointer;
  padding: 5px;

  &:hover {
    color: var(--color-primary);
    transform: none;
    box-shadow: none;
  }

  @media (max-width: 768px) {
    display: block;
  }
`;

const MobileMenu = styled.div<{ $isOpen: boolean }>`
  display: ${props => props.$isOpen ? 'flex' : 'none'};
  flex-direction: column;
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background-color: white;
  border-bottom: 1px solid var(--color-border);
  padding: 20px;
  gap: 15px;
  z-index: 99;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.05);
  
  @media (min-width: 769px) {
    display: none;
  }
`;

const NavLink = styled(Link)<{ $active?: boolean }>`
  color: ${props => props.$active ? 'var(--color-primary)' : 'var(--color-text)'};
  font-size: 16px;
  padding: 10px 14px;
  border-radius: 4px;
  transition: all 0.3s;
  text-decoration: none;
  position: relative;
  font-weight: ${props => props.$active ? 'bold' : 'normal'};

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 50%;
    width: ${props => props.$active ? '30px' : '0'};
    height: 2px;
    background-color: var(--color-primary);
    transition: all 0.3s;
    transform: translateX(-50%);
  }

  &:hover {
    color: var(--color-primary-light);
    background-color: rgba(138, 43, 226, 0.05);
    
    &::after {
      width: 30px;
    }
  }
  
  &[href="/about"] {
    background-color: var(--color-primary);
    color: white;
    font-weight: bold;
    
    &:hover {
      background-color: var(--color-primary-dark);
      transform: translateY(-2px);
      box-shadow: var(--shadow-soft);
    }
    
    &::after {
      display: none;
    }
  }
`;

const Header = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  return (
    <HeaderContainer>
      <HeaderInner>
        <Logo>
          <Link to="/">
            CHEMS-EDDOHA ENNAJARI
          </Link>
        </Logo>
        <MobileMenuButton onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? '✕' : '☰'}
        </MobileMenuButton>
        <Nav>
          <NavLink to="/" $active={location.pathname === '/'}>Home</NavLink>
          <NavLink to="/game" $active={location.pathname === '/game'}>Play Game</NavLink>
          <NavLink to="/project1" $active={location.pathname === '/project1'}>Discord Bot</NavLink>
          <NavLink to="/project2" $active={location.pathname === '/project2'}>Zone AI</NavLink>
          <NavLink to="/about" $active={location.pathname === '/about'}>About Me</NavLink>
        </Nav>
      </HeaderInner>
      <MobileMenu $isOpen={mobileMenuOpen}>
        <NavLink to="/" $active={location.pathname === '/'}>Home</NavLink>
        <NavLink to="/game" $active={location.pathname === '/game'}>Play Game</NavLink>
        <NavLink to="/project1" $active={location.pathname === '/project1'}>Discord Bot</NavLink>
        <NavLink to="/project2" $active={location.pathname === '/project2'}>Zone AI</NavLink>
        <NavLink to="/about" $active={location.pathname === '/about'}>About Me</NavLink>
      </MobileMenu>
    </HeaderContainer>
  );
};

export default Header;
