'use client';

import React from 'react';
import styled from '@emotion/styled';

const HeaderContainer = styled.div`
  margin-bottom: 90px;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: flex-start;
  column-gap: 48px;

  @media (max-width: 767px) {
    flex-direction: column;
    margin-bottom: 48px;
  }
`;

const LeftSection = styled.div`
  flex-grow: 12;
  flex-shrink: 1;
  flex-basis: 12;
`;

const Breadcrumb = styled.p`
  color: #666;
  font-size: 14px;
  margin-bottom: 48px;
  display: flex;
  align-items: center;
  column-gap: 12px;

  a {
    color: #666;
    text-decoration: none;

    &:hover {
      color: #0066cc;
    }
  }
`;

const Title = styled.h1`
  font-size: 48px;
  font-weight: 400;
  line-height: 1.2;
  margin: 0;

  @media (max-width: 767px) {
    font-size: 36px;
  }
`;

const RightSection = styled.div`
  padding-left: 144px;

  @media (max-width: 767px) {
    padding-left: 0;
    margin-top: 32px;
  }
`;

const MetaText = styled.p`
  color: #666;
  font-size: 14px;
  margin-bottom: 20px;
`;

const MetaLabel = styled.span`
  color: #666;
  font-size: 16px;
  margin-bottom: 16px;
  display: block;
`;

const AuthorSection = styled.div`
  margin-bottom: 48px;

  @media (max-width: 767px) {
    margin-bottom: 32px;
  }
`;

const Subtitle = styled.p`
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 32px;
  line-height: 1.4;
`;

const AuthorLabel = styled.p`
  font-size: 14px;
  font-weight: 600;
  color: #666;
  margin-bottom: 8px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const AuthorName = styled.p`
  font-size: 16px;
  color: #333;
  margin: 0;
`;

interface ArticleHeaderProps {
  title?: string;
  subtitle?: string;
  authorName?: string;
  publishDate?: string;
  readingTime?: number;
}

export const ArticleHeader: React.FC<ArticleHeaderProps> = ({
  title = '7 Steps to Calculate How Much House You Can Afford',
  subtitle = 'Understanding your home-buying budget is crucial to making a smart purchase that fits your financial situation and long-term goals.',
  authorName = 'Opendoor Editorial Team',
  publishDate = 'February 11, 2026',
  readingTime = 8,
}) => {
  return (
    <>
      <HeaderContainer>
        <LeftSection>
          <Breadcrumb>
            <a href="/">Home</a>
            <span>&gt;</span>
            <a href="/newsroom">Newsroom</a>
            <span>&gt;</span>
            <span style={{ color: '#333' }}>Home Buying Tips</span>
          </Breadcrumb>
          <Title>{title}</Title>
        </LeftSection>
        <RightSection>
          <MetaText>Reading Time — {readingTime} minutes</MetaText>
          <MetaLabel>Publication date: {publishDate}</MetaLabel>
        </RightSection>
      </HeaderContainer>

      <AuthorSection>
        <Subtitle>{subtitle}</Subtitle>
        <AuthorLabel>Author</AuthorLabel>
        <AuthorName>{authorName}</AuthorName>
      </AuthorSection>
    </>
  );
};
