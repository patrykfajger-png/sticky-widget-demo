/** @jsxImportSource @emotion/react */
'use client';

import React, { useState } from 'react';
import { css } from '@emotion/react';
import { Box, Text } from './MockBricks';
import { AddressInput } from './AddressInput';

interface StickyAddressWidgetProps {
  title?: string;
  subtitle?: string;
  placeholder?: string;
}

const StickyAddressWidget: React.FC<StickyAddressWidgetProps> = ({
  title = "What's your home worth?",
  subtitle = "Get a no-obligation cash offer from Opendoor in minutes.",
  placeholder = "Enter your home address"
}) => {
  const [isMobileActive, setIsMobileActive] = useState(false);

  return (
    <>
      {/* Mobile overlay backdrop */}
      {isMobileActive && (
        <div
          css={css`
            display: none;
            @media (max-width: 767px) {
              display: block;
              position: fixed;
              top: 0;
              left: 0;
              right: 0;
              bottom: 0;
              background: rgba(0, 0, 0, 0.5);
              z-index: 99;
              animation: fadeIn 0.3s ease-in-out;
            }
            @keyframes fadeIn {
              from {
                opacity: 0;
              }
              to {
                opacity: 1;
              }
            }
          `}
          onClick={() => setIsMobileActive(false)}
        />
      )}

      <div
        css={css`
          /* Desktop: left rail, sticky to top while scrolling through article body */
          grid-column: 1 / 5 !important;
          grid-row: 1 / span 9999;
          position: sticky;
          top: 100px;
          align-self: start;
          z-index: 10;
          height: fit-content;
          padding-right: 32px;

          /* Mobile: fixed at bottom, animates to center when active */
          @media (max-width: 767px) {
            grid-column: 1 / -1 !important;
            grid-row: auto !important;
            position: fixed !important;
            top: auto !important;
            bottom: ${isMobileActive ? '50%' : '0'} !important;
            left: 0 !important;
            right: 0 !important;
            padding: ${isMobileActive ? '0 16px' : '16px'} !important;
            padding-bottom: ${isMobileActive ? '0' : 'max(16px, env(safe-area-inset-bottom))'} !important;
            padding-right: ${isMobileActive ? '16px' : '16px'} !important;
            transform: ${isMobileActive ? 'translateY(50%)' : 'translateY(0)'};
            transition: all 0.3s ease-in-out;
            z-index: ${isMobileActive ? '100' : '10'} !important;
            max-width: ${isMobileActive ? '600px' : '100%'};
            margin: 0 auto;
            align-self: auto !important;
            height: auto !important;
          }
        `}
      >
        <div
          css={css`
            @media (max-width: 767px) {
              /* Override box padding on mobile when not active */
              > div {
                padding: ${isMobileActive ? '24px' : '12px 16px'} !important;
                border-radius: ${isMobileActive ? '16px' : '16px 16px 0 0'} !important;
              }
            }
          `}
        >
          <Box
            backgroundColor="#e3f2fd"
            borderRadius="$16x"
            padding="$12x"
            shadowColor="rgba(0,0,0,0.12)"
            shadowOffset={{ width: 0, height: 4 }}
            shadowRadius={24}
          >
        {title && (
          <Text
            tag="p"
            typography="$subheaderMedium"
            color="$contentPrimary"
            marginBottom="$4x"
            css={css`
              @media (max-width: 767px) {
                display: ${isMobileActive ? 'block' : 'none'};
              }
            `}
          >
            {title}
          </Text>
        )}
        {subtitle && (
          <Text
            tag="p"
            typography="$bodyMedium"
            color="$contentTertiary"
            marginBottom="$8x"
            css={css`
              @media (max-width: 767px) {
                display: ${isMobileActive ? 'block' : 'none'};
              }
            `}
          >
            {subtitle}
          </Text>
        )}
          <AddressInput
            inputLocation="article-sticky-address"
            trackingTaxonomy="article_sticky_address"
            placeholder={placeholder}
            hideLabel
            size="small"
            onFocus={() => setIsMobileActive(true)}
            onBlur={() => setIsMobileActive(false)}
          />
        </Box>
      </div>
    </div>
    </>
  );
};

export default StickyAddressWidget;
