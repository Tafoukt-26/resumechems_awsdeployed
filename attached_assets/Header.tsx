import React from 'react';
import { Link } from 'react-router-dom';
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
`;

const Nav = styled.nav`
  display: flex;
  gap: 20px;
`;

const NavLink = styled(Link)`
  color: #f8f8f2;
  font-size: 16px;
  padding: 8px 12px;
  border-radius: 4px;
  transition: background-color 0.3s;

  &:hover {
    background-color: #44475a;
    text-decoration: none;
  }
`;

const Header = () => {
  return (
    <HeaderContainer>
      <Logo>
        <Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>
          CHEMS-EDDOHA ENNAJARI
        </Link>
      </Logo>
      <Nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/game">Play Game</NavLink>
        <NavLink to="/project1">Discord Bot</NavLink>
        <NavLink to="/project2">Zone AI</NavLink>
      </Nav>
    </HeaderContainer>
  );
};

export default Header; 