import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import styled from 'styled-components';

const HeaderContainer = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  background-color: var(--color-primary);
  box-shadow: var(--shadow-medium);
`;

const Logo = styled.div`
  font-size: 24px;
  font-weight: bold;
  color: var(--color-background);

  a {
    color: inherit;
    text-decoration: none;
    transition: color 0.3s;

    &:hover {
      color: var(--color-accent);
    }
  }
`;

const Nav = styled.nav`
  display: flex;
  gap: 20px;

  @media (max-width: 768px) {
    gap: 10px;
  }
`;

const NavLink = styled(Link)<{ $active?: boolean }>`
  color: ${props => props.$active ? 'var(--color-peach)' : 'var(--color-accent)'};
  font-size: 16px;
  padding: 8px 12px;
  border-radius: 4px;
  transition: all 0.3s;
  text-decoration: none;
  font-weight: ${props => props.$active ? 'bold' : 'normal'};

  &:hover {
    background-color: var(--color-purple-dark);
    text-decoration: none;
  }
  
  &[href="/about"] {
    background-color: ${props => props.$active ? 'var(--color-peach)' : 'var(--color-accent)'};
    color: var(--color-purple-dark);
    font-weight: bold;
    
    &:hover {
      background-color: var(--color-peach);
      transform: translateY(-2px);
      box-shadow: var(--shadow-soft);
    }
  }
`;

const Header = () => {
  const location = useLocation();
  
  return (
    <HeaderContainer>
      <Logo>
        <Link to="/">
          CHEMS-EDDOHA ENNAJARI
        </Link>
      </Logo>
      <Nav>
        <NavLink to="/" $active={location.pathname === '/'}>Home</NavLink>
        <NavLink to="/game" $active={location.pathname === '/game'}>Play Game</NavLink>
        <NavLink to="/project1" $active={location.pathname === '/project1'}>Discord Bot</NavLink>
        <NavLink to="/project2" $active={location.pathname === '/project2'}>Zone AI</NavLink>
        <NavLink to="/about" $active={location.pathname === '/about'}>About Me</NavLink>
      </Nav>
    </HeaderContainer>
  );
};

export default Header;
