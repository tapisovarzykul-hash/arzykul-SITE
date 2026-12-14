import React from 'react';
import { MountainLogo, OymokDivider } from './KyrgyzOrnament';
import { Language, UI_COPY } from '../data/homepageData';

interface FooterProps {
  language: Language;
  onSelectFooterLink: (linkKey: 'about' | 'contact' | 'privacy') => void;
}

export default function Footer({ language, onSelectFooterLink }: FooterProps) {
  const copy = UI_COPY[language];

  return (
    <footer className="mt-auto border-t border-[#8D6B2B]/20 dark:border-[#C5A15B]/20 bg-[#FFFDF9]/90 dark:bg-[#151416] transition-colors duration-200">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <OymokDivider className="pt-4" />

        <div className="py-5 sm:py-6 flex flex-col lg:flex-row items-center justify-between gap-5">
          {/* Left: Mountain Logo + Name + Short Tagline */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
            <div className="flex items-center gap-2.5">
              <MountainLogo className="w-10 h-6 text-[#241B19] dark:text-[#E8DDC8] shrink-0" />
              <span className="font-serif text-[17px] font-bold text-[#241B19] dark:text-[#E8DDC8] whitespace-nowrap">
                {copy.brandName}
              </span>
            </div>
            <span
              aria-hidden="true"
              className="hidden sm:inline-block h-4 w-px bg-[#8D6B2B]/30 dark:bg-[#C5A15B]/30"
            />
            <span className="text-xs sm:text-[13px] text-[#645952] dark:text-[#A99F94] text-center sm:text-left">
              {copy.footerTagline}
            </span>
          </div>

          {/* Center: Social Media Icons + Links */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-7">
            <div className="flex items-center gap-2.5">
              <a
                href="#youtube"
                onClick={(e) => {
                  e.preventDefault();
                  onSelectFooterLink('about');
                }}
                aria-label="YouTube"
                className="w-8 h-8 rounded-xl border border-[#8D6B2B]/30 dark:border-[#C5A15B]/30 bg-[#F6F1E7] dark:bg-[#211B1D] flex items-center justify-center text-[#645952] dark:text-[#E0C58C] hover:text-[#E8DDC8] hover:bg-[#641D29] hover:border-[#C5A15B] transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
                  <path d="M21.8 8s-.2-1.4-.8-2c-.8-.8-1.6-.8-2-.9C16.2 5 12 5 12 5h0s-4.2 0-7 .1c-.4.1-1.2.1-2 .9-.6.6-.8 2-.8 2S2 9.6 2 11.2v1.5c0 1.6.2 3.2.2 3.2s.2 1.4.8 2c.8.8 1.8.8 2.2.9 1.6.1 6.8.1 6.8.1s4.2 0 7-.1c.4-.1 1.2-.1 2-.9.6-.6.8-2 .8-2s.2-1.6.2-3.2v-1.5C22 9.6 21.8 8 21.8 8ZM9.9 14.6V9.2l5.3 2.7-5.3 2.7Z" />
                </svg>
              </a>

              <a
                href="#instagram"
                onClick={(e) => {
                  e.preventDefault();
                  onSelectFooterLink('about');
                }}
                aria-label="Instagram"
                className="w-8 h-8 rounded-xl border border-[#8D6B2B]/30 dark:border-[#C5A15B]/30 bg-[#F6F1E7] dark:bg-[#211B1D] flex items-center justify-center text-[#645952] dark:text-[#E0C58C] hover:text-[#E8DDC8] hover:bg-[#641D29] hover:border-[#C5A15B] transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>

              <a
                href="#telegram"
                onClick={(e) => {
                  e.preventDefault();
                  onSelectFooterLink('contact');
                }}
                aria-label="Telegram"
                className="w-8 h-8 rounded-xl border border-[#8D6B2B]/30 dark:border-[#C5A15B]/30 bg-[#F6F1E7] dark:bg-[#211B1D] flex items-center justify-center text-[#645952] dark:text-[#E0C58C] hover:text-[#E8DDC8] hover:bg-[#641D29] hover:border-[#C5A15B] transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
                  <path d="M21.4 4.2 2.9 11.4c-.9.3-.9 1.6.1 1.9l4.7 1.5 1.8 5.6c.2.7 1.1.9 1.6.4l2.7-2.6 4.9 3.6c.6.4 1.5.1 1.7-.7l2.9-15.6c.2-.9-.7-1.6-1.9-1.3ZM9.6 14.3l8.2-6.1-6.5 7.4-.3 3-1.4-4.3Z" />
                </svg>
              </a>

              <a
                href="#facebook"
                onClick={(e) => {
                  e.preventDefault();
                  onSelectFooterLink('about');
                }}
                aria-label="Facebook"
                className="w-8 h-8 rounded-xl border border-[#8D6B2B]/30 dark:border-[#C5A15B]/30 bg-[#F6F1E7] dark:bg-[#211B1D] flex items-center justify-center text-[#645952] dark:text-[#E0C58C] hover:text-[#E8DDC8] hover:bg-[#641D29] hover:border-[#C5A15B] transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
                  <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9Z" />
                </svg>
              </a>
            </div>

            <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:text-[13px]">
              <button
                type="button"
                onClick={() => onSelectFooterLink('about')}
                className="py-1 text-[#645952] dark:text-[#A99F94] hover:text-[#641D29] dark:hover:text-[#E0C58C] transition-colors whitespace-nowrap cursor-pointer"
              >
                {copy.footerLinks.about}
              </button>
              <button
                type="button"
                onClick={() => onSelectFooterLink('contact')}
                className="py-1 text-[#645952] dark:text-[#A99F94] hover:text-[#641D29] dark:hover:text-[#E0C58C] transition-colors whitespace-nowrap cursor-pointer"
              >
                {copy.footerLinks.contact}
              </button>
              <button
                type="button"
                onClick={() => onSelectFooterLink('privacy')}
                className="py-1 text-[#645952] dark:text-[#A99F94] hover:text-[#641D29] dark:hover:text-[#E0C58C] transition-colors whitespace-nowrap cursor-pointer"
              >
                {copy.footerLinks.privacy}
              </button>
            </nav>
          </div>

          <div className="text-xs text-[#645952] dark:text-[#A99F94] text-center lg:text-right">
            {copy.copyright}
          </div>
        </div>
      </div>
    </footer>
  );
}
