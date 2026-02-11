'use client';

import React from 'react';
import styled from '@emotion/styled';

const FooterSection = styled.footer`
  padding: 60px 0;
  background: #fff;

  @media (max-width: 767px) {
    padding: 30px;
    padding-bottom: 120px;
  }
`;

const Container = styled.div`
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 24px;
`;

const FooterColumns = styled.div`
  display: flex;
  justify-content: space-between;

  @media (max-width: 767px) {
    flex-wrap: wrap;
  }
`;

const FooterCol = styled.div`
  width: 25%;

  @media (max-width: 767px) {
    float: left;
    width: 45%;
    margin-right: 5%;
    text-align: left;
  }
`;

const H6 = styled.h6`
  text-transform: uppercase;
  margin: 20px 0;
  font-size: 14px;
  color: #1a1a1a;
  font-weight: 600;
`;

const FooterColUL = styled.ul`
  padding: 0;
  margin: 10px 0 30px 0;
  list-style: none;
`;

const FooterColLI = styled.li`
  padding: 0;
  margin: 10px 0;
`;

const FooterLink = styled.a`
  color: #666;
  text-decoration: none;
  font-size: 14px;

  &:hover {
    color: #0066cc;
  }
`;

const SocialIcons = styled.div`
  flex: 1;
  padding: 50px 0;
  text-align: center;

  @media (max-width: 767px) {
    margin: 15px 0;
    padding: 30px 0;
    border-top: 1px solid #dedede;
    border-bottom: 1px solid #dedede;
  }
`;

const SocialIconA = styled.a`
  display: inline-block;
  margin: 0 10px;
`;

const CopyrightRow = styled.div`
  color: #666;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 20px;
`;

const FairHousing = styled.img`
  height: 45px;
  margin-left: auto;

  @media (max-width: 767px) {
    margin-top: 20px;
    height: 35px;
    float: none;
  }
`;

const LegalP = styled.p`
  font-size: 12px;
  color: #666;
  margin: 12px 0;
  line-height: 1.6;

  a {
    font-size: 12px;
    text-decoration: underline;
    margin: 12px 0;
    color: #666;

    &:hover {
      color: #0066cc;
    }
  }
`;

export const Footer: React.FC = () => {
  return (
    <FooterSection>
      <Container>
        <FooterColumns>
          <FooterCol>
            <H6>Sell your home</H6>
            <FooterColUL>
              <FooterColLI>
                <FooterLink href="https://www.opendoor.com/">Request an offer</FooterLink>
              </FooterColLI>
              <FooterColLI>
                <FooterLink href="https://www.opendoor.com/reviews">Reviews</FooterLink>
              </FooterColLI>
              <FooterColLI>
                <FooterLink href="https://www.opendoor.com/w/stories">Stories</FooterLink>
              </FooterColLI>
            </FooterColUL>
            <H6>Buy a home</H6>
            <FooterColUL>
              <FooterColLI>
                <FooterLink href="https://www.opendoor.com/w/homes">Buy</FooterLink>
              </FooterColLI>
            </FooterColUL>
            <H6>Partners</H6>
            <FooterColUL>
              <FooterColLI>
                <FooterLink href="https://www.opendoor.com/w/vendor-partnerships">Vendors</FooterLink>
              </FooterColLI>
              <FooterColLI>
                <FooterLink href="https://www.opendoor.com/w/partner/builder">Builder</FooterLink>
              </FooterColLI>
            </FooterColUL>
          </FooterCol>

          <FooterCol style={{ display: 'none' }}>
            <H6>Buy and sell</H6>
            <FooterColUL>
              <FooterColLI>
                <FooterLink href="https://www.opendoor.com/w/builder">Builder trade-up</FooterLink>
              </FooterColLI>
            </FooterColUL>
            <H6>Agents</H6>
            <FooterColUL>
              <FooterColLI>
                <FooterLink href="https://www.opendoor.com/w/agents#alp-buy--form">Make an offer</FooterLink>
              </FooterColLI>
              <FooterColLI>
                <FooterLink href="https://www.opendoor.com/w/agents">Request an offer</FooterLink>
              </FooterColLI>
            </FooterColUL>
            <H6>Resources</H6>
            <FooterColUL>
              <FooterColLI>
                <FooterLink href="https://www.opendoor.com/w/blog">Blog</FooterLink>
              </FooterColLI>
              <FooterColLI>
                <FooterLink href="https://www.opendoor.com/w/resources">Guides</FooterLink>
              </FooterColLI>
              <FooterColLI>
                <FooterLink href="https://www.opendoor.com/articles/topic/briefs">Briefs</FooterLink>
              </FooterColLI>
              <FooterColLI>
                <FooterLink href="https://help.opendoor.com">Help Center</FooterLink>
              </FooterColLI>
            </FooterColUL>
          </FooterCol>

          <FooterCol>
            <H6>About</H6>
            <FooterColUL>
              <FooterColLI>
                <FooterLink href="https://www.opendoor.com/w/about">Company</FooterLink>
              </FooterColLI>
              <FooterColLI>
                <FooterLink href="https://www.opendoor.com/jobs">Careers</FooterLink>
              </FooterColLI>
              <FooterColLI>
                <FooterLink href="https://www.opendoor.com/press">Press</FooterLink>
              </FooterColLI>
              <FooterColLI>
                <FooterLink href="https://www.opendoor.com/w/contact-us">Contact</FooterLink>
              </FooterColLI>
              <FooterColLI>
                <FooterLink href="https://investor.opendoor.com/">Investors</FooterLink>
              </FooterColLI>
            </FooterColUL>
            <H6>Terms & privacy</H6>
            <FooterColUL>
              <FooterColLI>
                <FooterLink href="https://www.opendoor.com/w/safety">Trust & Safety</FooterLink>
              </FooterColLI>
              <FooterColLI>
                <FooterLink href="https://www.opendoor.com/w/terms">Terms of Service</FooterLink>
              </FooterColLI>
              <FooterColLI>
                <FooterLink href="https://www.opendoor.com/w/privacy">Privacy Policy</FooterLink>
              </FooterColLI>
              <FooterColLI>
                <FooterLink href="https://www.opendoor.com/w/privacy#ccpa">Notice at Collection</FooterLink>
              </FooterColLI>
              <FooterColLI>
                <FooterLink href="https://opendoor-privacy.relyance.ai/">Do Not Sell My Info</FooterLink>
              </FooterColLI>
            </FooterColUL>
          </FooterCol>

          <FooterCol style={{ display: 'none' }}>
            <H6>Download App</H6>
            <FooterLink
              href="https://play.google.com/store/apps/details?id=com.opendoor.buyerapp&hl=en"
              style={{ marginBottom: '10px', display: 'block' }}
            >
              <img
                src="https://images.opendoor.com/source/s3/imgdrop-production/3a52f003f27742f3b4384a3168352335.png?preset=square-2048"
                alt="Play store button"
                width={140}
                loading="lazy"
              />
            </FooterLink>
            <FooterLink
              href="https://itunes.apple.com/us/app/opendoor-homes-all-day-open/id1143708068?mt=8"
              style={{ marginBottom: '10px', display: 'block' }}
            >
              <img
                src="https://images.opendoor.com/source/s3/imgdrop-production/03f8e282af254a80ac28358e640319ab.svg?preset=square-2048"
                alt="App store button"
                width={140}
                loading="lazy"
              />
            </FooterLink>
          </FooterCol>
        </FooterColumns>

        <SocialIcons>
          <SocialIconA href="https://www.facebook.com/OpendoorHQ">
            <img
              src="https://images.opendoor.com/source/s3/imgdrop-production/1ac79b6da72048e5ac4e3770a67d9f51.svg?preset=square-2048"
              alt="Facebook"
              width="25px"
              height="25px"
              loading="lazy"
            />
          </SocialIconA>
          <SocialIconA href="https://twitter.com/Opendoor">
            <img
              src="https://images.opendoor.com/source/s3/imgdrop-production/f2641428da574ecf908264f2ab31a032.svg?preset=square-2048"
              alt="Twitter"
              width="25px"
              height="25px"
              loading="lazy"
            />
          </SocialIconA>
          <SocialIconA href="https://www.linkedin.com/company/opendoor-com/">
            <img
              src="https://images.opendoor.com/source/s3/imgdrop-production/eb24a868176f4dc182c1f3de199481e7.svg?preset=square-2048"
              alt="Linkedin"
              width="25px"
              height="25px"
              loading="lazy"
            />
          </SocialIconA>
        </SocialIcons>

        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <a
            href="https://www.bbb.org/us/az/tempe/profile/real-estate-services/opendoor-1126-1000060421/#sealclick"
            target="_blank"
            rel="nofollow noopener noreferrer"
          >
            <img
              src="https://seal-central-northern-western-arizona.bbb.org/seals/blue-seal-200-42-bbb-1000060421.png"
              alt="Opendoor BBB Business Review"
              style={{ display: 'block', margin: 'auto' }}
              loading="lazy"
              width="200px"
              height="50px"
            />
          </a>
        </div>

        <CopyrightRow>
          &copy; {new Date().getFullYear()} Opendoor
          <FairHousing
            alt="Equal Opportunity Housing Logo"
            src="https://images.opendoor.com/source/s3/imgdrop-production/2cfd25967a794adabcc97873553da5ab.png?preset=square-2048"
            loading="lazy"
            width="50px"
            height="50px"
          />
        </CopyrightRow>

        <div style={{ marginTop: '40px' }}>
          <LegalP>
            Learn more about the{' '}
            <a href="https://www.opendoor.com/w/terms#brokerages">Opendoor Brokerages</a>
          </LegalP>
          <LegalP>
            Opendoor Brokerage LLC and Opendoor Brokerage Inc. hold real estate brokerage{' '}
            <a href="https://www.opendoor.com/brokerages">licenses</a> in multiple states.
          </LegalP>
          <LegalP style={{ marginLeft: '36px' }}>
            California: Opendoor Brokerage Inc. California DRE# 02061130
          </LegalP>
        </div>
      </Container>
    </FooterSection>
  );
};
