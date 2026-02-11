'use client';

import styled from '@emotion/styled';
import StickyAddressWidget from '@/components/StickyAddressWidget';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ArticleHeader } from '@/components/ArticleHeader';
import { RelatedArticles } from '@/components/ArticleMeta';

const HEADER_HEIGHT = 65;
const MAX_WIDTH = 1440;

const PageWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: #f5f5f5;
`;

const ArticleSection = styled.article`
  background-color: #f5f5f5;
  margin-top: ${HEADER_HEIGHT}px;
`;

const HeaderBox = styled.div`
  background-color: #ffffff;
  padding: 64px 24px;
  border-bottom-right-radius: 64px;
  border-bottom-left-radius: 64px;
`;

const HeaderInner = styled.div`
  max-width: ${MAX_WIDTH}px;
  margin: 0 auto;
  width: 100%;

  @media (min-width: 768px) {
    padding: 0 80px;
  }

  @media (min-width: 1024px) {
    padding: 0 128px;
  }
`;

const ArticleContainer = styled.div`
  width: 100%;
  max-width: ${MAX_WIDTH}px;
  padding: 64px 24px;
  margin: auto;

  @media (min-width: 768px) {
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
  }

  > p,
  > ul,
  > ol,
  > blockquote,
  > hr,
  > table {
    grid-column: 5 / -2;
    margin-bottom: 0;
  }

  > h1,
  > h2,
  > h3,
  > h4 {
    grid-column: 5 / -2;
    margin-bottom: 0;
    font-weight: 400;
  }

  > p b, > p strong {
    font-weight: 500;
  }

  > div {
    grid-column: 1 / -1;
    margin-bottom: 0;
  }

  > * + * {
    margin-top: 48px !important;
  }

  > h1 + *,
  > h2 + *,
  > h3 + *,
  > h4 + *,
  > * + h1,
  > * + h2,
  > * + h3,
  > * + h4 {
    margin-top: 96px !important;
  }

  hr {
    background-color: #e5e5e5;
    border: none;
    grid-column: 2 / -2;
    height: 1px;
    margin-inline: auto;
    width: 100%;
  }

  /* Article body typography */
  p {
    font-size: 18px;
    line-height: 1.7;
    color: #333;
  }

  h2 {
    font-size: 32px;
    color: #1a1a1a;
    line-height: 1.3;
  }

  h3 {
    font-size: 24px;
    color: #1a1a1a;
    line-height: 1.4;
  }

  ul, ol {
    padding-left: 24px;
    font-size: 16px;
    line-height: 1.8;
    color: #444;

    li {
      margin-bottom: 12px;
    }
  }
`;

const ProTipBox = styled.div`
  grid-column: 5 / -2 !important;
  background-color: #f0f7ff;
  padding: 24px;
  border-radius: 8px;
  border-left: 4px solid #0066cc;
  margin-top: 48px !important;

  strong {
    color: #0066cc;
    font-size: 14px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    display: block;
    margin-bottom: 12px;
  }

  p {
    margin: 0;
    line-height: 1.6;
    color: #333;
    font-size: 15px;
  }
`;

const ExampleBox = styled.div`
  grid-column: 5 / -2 !important;
  background-color: #fff9e6;
  padding: 24px;
  border-radius: 8px;
  margin-top: 48px !important;

  h4 {
    font-weight: 600;
    margin-bottom: 12px;
    color: #1a1a1a;
    font-size: 16px;
  }

  p {
    font-size: 15px;
    line-height: 1.6;
    color: #444;
    margin: 0;
  }
`;

export default function Home() {
  return (
    <PageWrapper>
      <Header activeNav="sell" />

      <ArticleSection>
        <HeaderBox>
          <HeaderInner>
            <ArticleHeader />
          </HeaderInner>
        </HeaderBox>

        <ArticleContainer>
          {/* Sticky Widget - Left Rail */}
          <StickyAddressWidget
            title="What's your home worth?"
            subtitle="Get a no-obligation cash offer from Opendoor in minutes."
            placeholder="Enter your home address"
          />

          {/* Article Content */}
          <p>
            Buying a home is one of the biggest financial decisions you'll ever make. Understanding how much house you can afford is crucial to making a smart purchase that fits your budget and lifestyle. This guide will walk you through seven essential steps to calculate your home-buying budget.
          </p>
          <p>
            Whether you're a first-time homebuyer or looking to upgrade, these steps will help you determine a realistic price range and avoid overextending yourself financially.
          </p>

          <h2>Step 1: Calculate Your Gross Monthly Income</h2>
          <p>
            Your gross monthly income is the total amount you earn before taxes and deductions. This includes your salary, bonuses, commissions, and any other regular income sources.
          </p>
          <p>
            To calculate this, add up all your income sources and divide by 12 if you're working with annual figures. Lenders use this number as a baseline to determine how much you can borrow.
          </p>
          <ProTipBox>
            <strong>Pro Tip</strong>
            <p>
              Include all sources of stable income, but be conservative. Lenders want to see consistent earnings over time.
            </p>
          </ProTipBox>

          <h2>Step 2: Review Your Credit Score</h2>
          <p>
            Your credit score plays a significant role in determining your mortgage interest rate. A higher score typically means lower interest rates, which can save you thousands over the life of your loan.
          </p>
          <p>
            Check your credit report for errors and work on improving your score if needed. Aim for a score of 740 or higher to qualify for the best rates.
          </p>
          <ul>
            <li>Excellent (740+): Best rates available</li>
            <li>Good (700-739): Competitive rates</li>
            <li>Fair (650-699): Higher rates, still eligible</li>
            <li>Poor (below 650): May need FHA or specialized loans</li>
          </ul>

          <h2>Step 3: Calculate Your Debt-to-Income Ratio</h2>
          <p>
            Your debt-to-income (DTI) ratio is calculated by dividing your monthly debt payments by your gross monthly income. Most lenders prefer a DTI ratio of 43% or lower.
          </p>
          <p>
            This includes car loans, student loans, credit card payments, and any other recurring debt obligations. The lower your DTI, the more house you can typically afford.
          </p>
          <ExampleBox>
            <h4>DTI Example Calculation:</h4>
            <p>
              Monthly debt: $1,500<br />
              Gross monthly income: $5,000<br />
              DTI: $1,500 ÷ $5,000 = 30% ✅
            </p>
          </ExampleBox>

          <h2>Step 4: Determine Your Down Payment</h2>
          <p>
            The size of your down payment affects both your monthly mortgage payment and the interest rate you'll receive. While 20% is traditional, many buyers put down less.
          </p>
          <p>
            However, putting down less than 20% typically requires private mortgage insurance (PMI), which adds to your monthly costs. Save as much as you can for a down payment to reduce your overall borrowing costs.
          </p>

          <h2>Step 5: Factor in Additional Homeownership Costs</h2>
          <p>
            Beyond your mortgage payment, homeownership comes with additional costs like property taxes, homeowners insurance, HOA fees, maintenance, and utilities.
          </p>
          <p>
            A general rule of thumb is to budget 1-2% of your home's value annually for maintenance and repairs. Don't forget to account for these ongoing expenses when calculating affordability.
          </p>

          <h2>Step 6: Use the 28/36 Rule</h2>
          <p>
            The 28/36 rule suggests that you should spend no more than 28% of your gross monthly income on housing costs and no more than 36% on total debt.
          </p>
          <p>
            This conservative guideline helps ensure you don't become "house poor" and still have enough left over for savings, retirement, and enjoying life.
          </p>

          <h2>Step 7: Get Pre-Approved</h2>
          <p>
            Once you've calculated your budget, get pre-approved by a lender. This gives you a clear picture of how much you can borrow and shows sellers you're a serious buyer.
          </p>
          <p>
            Pre-approval involves a thorough review of your finances and typically takes a few days. It's an essential step before you start house hunting in earnest.
          </p>

          <hr />

          <h2>Conclusion</h2>
          <p>
            Calculating how much house you can afford requires careful consideration of your income, debts, savings, and lifestyle goals. By following these seven steps, you'll be well-prepared to make an informed decision.
          </p>
          <p>
            Remember, just because you can afford a certain price doesn't mean you should stretch your budget to the limit. Leave room for unexpected expenses and future financial goals.
          </p>

          <div>
            <RelatedArticles />
          </div>
        </ArticleContainer>
      </ArticleSection>

      <Footer />
    </PageWrapper>
  );
}
