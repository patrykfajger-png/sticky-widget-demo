'use client';

import React, { useState } from 'react';
import styled from '@emotion/styled';

const HeaderWrapper = styled.header`
  background: #ffffff;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 100;
  width: 100%;
  box-shadow: 0px 3px 40px rgba(68, 89, 109, 0.1);
`;

const Container = styled.div`
  display: flex;
  padding: 15px 24px;
  justify-content: space-between;
  align-items: center;
  max-width: 1440px;
  margin: 0 auto;
`;

const Left = styled.div`
  display: flex;
  align-items: center;
  flex: 1;
`;

const MenuButton = styled.button`
  border: 0;
  height: 27px;
  width: 27px;
  margin-right: 15px;
  cursor: pointer;
  float: left;
  background: transparent
    url('https://images.opendoor.com/source/s3/imgdrop-production/06fcecd57df4411b9f7448f24fbff233.svg?preset=square-2048')
    center no-repeat;
  padding: 0;
`;

const Middle = styled.div`
  @media (max-width: 767px) {
    display: none;
  }
`;

const Nav = styled.nav`
  padding-left: 0;
  margin-bottom: 0;
  list-style: none;
`;

const NavUL = styled.ul`
  display: inline-block;
  margin: 0;
  list-style: none;
  padding: 0;
`;

const NavLI = styled.li`
  display: inline-block;
  margin: 0 10px;
`;

const NavLIA = styled.a<{ $active?: boolean }>`
  color: ${(props) => (props.$active ? '#0066cc' : '#525975')};
  text-decoration: none;
  font-weight: 500;
  font-size: 15px;

  &:hover {
    color: #0066cc;
  }
`;

const Right = styled.div`
  flex: 1;
  text-align: right;
`;

const SignInLink = styled.a`
  color: #333;
  text-decoration: none;
  font-weight: 600;
  font-size: 15px;
  cursor: pointer;

  &:hover {
    color: #0066cc;
  }
`;

const SkipLinkButton = styled.button`
  align-items: center;
  background-color: #ffffff;
  border: 0;
  bottom: 0;
  color: #0066cc;
  display: flex;
  justify-content: center;
  left: 0;
  outline: 0;
  position: absolute;
  top: 0;
  transform: translateX(-100%);
  width: 100%;
  z-index: 1;
  font-weight: 600;

  &:focus {
    text-decoration: underline;
    transform: translateX(0);
  }
`;

interface HeaderProps {
  activeNav?: 'sell' | 'buy' | 'buy-and-sell';
}

export const Header: React.FC<HeaderProps> = ({ activeNav = 'sell' }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleMenuClick = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleSkipToContent = () => {
    const mainElem = document.querySelector('main');
    mainElem && (mainElem as HTMLElement).focus();
  };

  return (
    <HeaderWrapper>
      <SkipLinkButton onClick={handleSkipToContent}>
        Skip to main content
      </SkipLinkButton>
      <Container>
        <Left>
          <MenuButton
            aria-controls="nav-menu"
            aria-expanded={isMenuOpen ? 'true' : 'false'}
            aria-haspopup="true"
            aria-label="Navigation menu"
            onClick={handleMenuClick}
          />
          <img
            src="https://images.opendoor.com/source/s3/imgdrop-production/2024-09-1726263311004-74235.png?preset=square-2048"
            alt="Opendoor"
            height={27}
          />
        </Left>
        <Middle>
          <Nav>
            <NavUL>
              <NavLI>
                <NavLIA href="/" $active={activeNav === 'sell'}>
                  Sell
                </NavLIA>
              </NavLI>
              <NavLI>
                <NavLIA href="/homes" $active={activeNav === 'buy'}>
                  Buy
                </NavLIA>
              </NavLI>
            </NavUL>
          </Nav>
        </Middle>
        <Right>
          <SignInLink href="#">Sign In</SignInLink>
        </Right>
      </Container>
    </HeaderWrapper>
  );
};
