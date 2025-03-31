import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import styled from 'styled-components';

const HeaderContainer = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  background-color: #282a36;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
`;

const Logo = styled.div`
  font-size: 24px;
  font-weight: bold;
  color: #ff79c6;

  a {
    color: inherit;
    text-decoration: none;
    transition: color 0.3s;

    &:hover {
      color: #50fa7b;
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
  color: ${props => props.$active ? '#50fa7b' : '#f8f8f2'};
  font-size: 16px;
  padding: 8px 12px;
  border-radius: 4px;
  transition: background-color 0.3s, color 0.3s;
  text-decoration: none;

  &:hover {
    background-color: #44475a;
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
