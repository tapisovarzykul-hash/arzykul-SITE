import React, { useState, useRef, useEffect } from 'react';
import {
  Home,
  Landmark,
  Users,
  BookOpen,
  MapPin,
  Sun,
  Moon,
  Globe,
  ChevronDown,
  UserRound,
  ShieldCheck,
  Menu,
  X,
  History,
  Sparkles,
} from 'lucide-react';
import { MountainLogo } from './KyrgyzOrnament';
import { Language, NavSectionId, UI_COPY } from '../data/homepageData';
import { useFirebase } from '../context/FirebaseContext';

interface NavbarProps {
  activeNav: NavSectionId;
  onSelectNav: (id: NavSectionId) => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  onOpenLogin: () => void;
  onOpenAdmin: () => void;
  onOpenAiAssistant?: () => void;
  isAdminRoute?: boolean;
}

const NAV_ITEMS: { id: NavSectionId; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'home', icon: Home },
  { id: 'timemachine', icon: History },
  { id: 'map', icon: MapPin },
  { id: 'heroes', icon: Users },
  { id: 'monuments', icon: Landmark },
  { id: 'writers', icon: BookOpen },
];

export default function Navbar({
  activeNav,
  onSelectNav,
  theme,
  onToggleTheme,
  language,
  onChangeLanguage,
  onOpenLogin,
  onOpenAdmin,
  onOpenAiAssistant,
  isAdminRoute = false,
}: NavbarProps) {
  const copy = UI_COPY[language];
  const { user, profile, isAdmin } = useFirebase();
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLangMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const accountFallback =
    language === 'RU' ? 'Кабинет' : language === 'EN' ? 'Account' : 'Кабинет';
  const adminShortLabel =
    language === 'RU' ? 'Админ' : language === 'EN' ? 'Admin' : 'Админ';
  const adminPanelLabel =
    language === 'RU'
      ? 'Админ-панель'
      : language === 'EN'
        ? 'Admin Panel'
        : 'Админ панел';

  const shortUserName =
    (profile?.displayName || user?.displayName || '').split(' ')[0] || accountFallback;

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FFFDF9]/82 dark:bg-[#151416]/82 backdrop-blur-xl border-b border-[#8D6B2B]/20 dark:border-[#C5A15B]/20 shadow-sm shadow-black/5 dark:shadow-black/40 transition-colors duration-200">
      <div className="max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-8 h-[66px] sm:h-[74px] flex items-center justify-between gap-2 sm:gap-4">
        {/* Left: Mountain + Tunduk Sun Logo + Brand Identity */}
        <button
          type="button"
          onClick={() => {
            setMobileMenuOpen(false);
            onSelectNav('home');
          }}
          className="flex items-center gap-2 sm:gap-3 text-left min-w-0 shrink group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15B] rounded-xl py-1.5 cursor-pointer"
        >
          <MountainLogo className="w-9 h-6 sm:w-11 sm:h-7 text-[#241B19] dark:text-[#E8DDC8] transition-transform duration-200 group-hover:scale-105 shrink-0" />
          <div className="flex flex-col justify-center min-w-0">
            <span className="font-serif text-base sm:text-xl font-bold leading-none tracking-tight text-[#241B19] dark:text-[#E8DDC8] truncate">
              {copy.brandName}
            </span>
            <span className="mt-1 text-[10px] sm:text-[11px] leading-none text-[#645952] dark:text-[#C5A15B] truncate">
              {copy.brandTagline}
            </span>
          </div>
        </button>

        {/* Center: 6 Navigation Links */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-2 xl:gap-4 h-full"
        >
          {NAV_ITEMS.map(({ id, icon: Icon }) => {
            const isActive = !isAdminRoute && activeNav === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelectNav(id)}
                className={`relative h-full flex items-center gap-1.5 text-[12px] xl:text-[13px] font-medium whitespace-nowrap shrink-0 px-1.5 transition-colors duration-150 focus-visible:outline-none focus-visible:text-[#C5A15B] cursor-pointer ${
                  isActive
                    ? 'text-[#641D29] dark:text-[#E0C58C] font-semibold'
                    : 'text-[#645952] dark:text-[#E8DDC8]/80 hover:text-[#641D29] dark:hover:text-[#E0C58C]'
                }`}
              >
                <Icon
                  className={`w-3.5 h-3.5 shrink-0 ${
                    isActive
                      ? 'text-[#641D29] dark:text-[#C5A15B]'
                      : 'text-[#645952] dark:text-[#A99F94]'
                  }`}
                />
                <span>{copy.nav[id]}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-1 right-1 h-[2.5px] bg-gradient-to-r from-[#641D29] via-[#C5A15B] to-[#641D29] dark:from-[#C5A15B] dark:via-[#E0C58C] dark:to-[#C5A15B] rounded-t-full"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: AI Launcher + Theme Toggle + Language Selector + Admin + Glass Login */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {onOpenAiAssistant && (
            <button
              type="button"
              onClick={onOpenAiAssistant}
              title={copy.aiTitle}
              aria-label={copy.aiTitle}
              className="hidden xl:inline-flex items-center gap-1.5 h-9 px-3 rounded-xl royal-glass-btn text-xs font-semibold cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#8D6B2B] dark:text-[#E0C58C]" />
              <span>AI</span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Light theme' : 'Dark theme'}
            className="w-9 h-9 rounded-xl flex items-center justify-center text-[#645952] dark:text-[#E0C58C] bg-[#F6F1E7]/70 dark:bg-[#211B1D]/70 hover:bg-[#641D29]/12 dark:hover:bg-[#641D29]/45 border border-[#8D6B2B]/20 dark:border-[#C5A15B]/25 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15B]"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Language Selector */}
          <div className="relative" ref={langRef}>
            <button
              type="button"
              onClick={() => setLangMenuOpen((prev) => !prev)}
              aria-expanded={langMenuOpen}
              aria-haspopup="listbox"
              className="flex items-center gap-1 sm:gap-1.5 h-9 px-2.5 sm:px-3 rounded-xl text-xs sm:text-sm font-medium text-[#241B19] dark:text-[#E8DDC8] bg-[#F6F1E7]/80 dark:bg-[#211B1D]/75 hover:border-[#C5A15B]/55 border border-[#8D6B2B]/25 dark:border-[#C5A15B]/25 backdrop-blur-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15B]"
            >
              <Globe className="w-3.5 h-3.5 text-[#8D6B2B] dark:text-[#C5A15B]" />
              <span>{language}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#645952] dark:text-[#A99F94] transition-transform duration-150 ${
                  langMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {langMenuOpen && (
              <div
                role="listbox"
                aria-label="Select language"
                className="absolute right-0 mt-2 w-28 rounded-xl bg-[#FFFDF9]/95 dark:bg-[#211B1D]/95 backdrop-blur-xl border border-[#8D6B2B]/25 dark:border-[#C5A15B]/30 shadow-xl py-1 z-50"
              >
                {(['KG', 'RU', 'EN'] as Language[]).map((langOption) => (
                  <button
                    key={langOption}
                    type="button"
                    role="option"
                    aria-selected={language === langOption}
                    onClick={() => {
                      onChangeLanguage(langOption);
                      setLangMenuOpen(false);
                    }}
                    className={`w-full px-3.5 py-2 text-left text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer ${
                      language === langOption
                        ? 'text-[#641D29] dark:text-[#E0C58C] bg-[#641D29]/10 dark:bg-[#641D29]/35'
                        : 'text-[#241B19] dark:text-[#E8DDC8] hover:bg-[#641D29]/8 dark:hover:bg-white/5'
                    }`}
                  >
                    <span>{langOption}</span>
                    {language === langOption && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C5A15B]" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Admin Panel button (visible only to verified admins) */}
          {isAdmin && (
            <button
              type="button"
              onClick={onOpenAdmin}
              className={`hidden sm:flex items-center gap-1.5 h-9 px-3 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isAdminRoute
                  ? 'royal-glass-btn-gold'
                  : 'royal-glass-btn'
              }`}
            >
              <ShieldCheck className="w-4 h-4 text-[#C5A15B]" />
              <span>{adminShortLabel}</span>
            </button>
          )}

          {/* Glass Burgundy-Gold Login / User CTA */}
          <button
            type="button"
            onClick={onOpenLogin}
            className="hidden sm:flex items-center gap-2 h-9 px-4 rounded-xl royal-glass-btn-gold text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0C58C]"
          >
            {user?.photoURL ? (
              <img
                src={user.photoURL}
                alt={shortUserName}
                referrerPolicy="no-referrer"
                className="w-5 h-5 rounded-full object-cover border border-[#E0C58C]/60"
              />
            ) : (
              <UserRound className="w-4 h-4 text-[#E0C58C]" />
            )}
            <span>{user ? shortUserName : copy.login}</span>
          </button>

          {/* Mobile / Tablet Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="lg:hidden w-9 h-9 rounded-xl flex items-center justify-center text-[#241B19] dark:text-[#E8DDC8] border border-[#8D6B2B]/20 dark:border-[#C5A15B]/25 bg-[#F6F1E7]/70 dark:bg-[#211B1D]/75 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Tablet/Mobile Frosted Glass Dropdown Nav */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#8D6B2B]/20 dark:border-[#C5A15B]/20 bg-[#FFFDF9]/96 dark:bg-[#151416]/96 backdrop-blur-xl px-4 py-3 space-y-1.5 shadow-xl">
          {NAV_ITEMS.map(({ id, icon: Icon }) => {
            const isActive = !isAdminRoute && activeNav === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  onSelectNav(id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full min-h-[44px] flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#641D29]/15 dark:bg-[#641D29]/50 text-[#641D29] dark:text-[#E0C58C] border border-[#C5A15B]/45'
                    : 'text-[#241B19] dark:text-[#E8DDC8] hover:bg-[#641D29]/10 dark:hover:bg-[#211B1D]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0 text-[#C5A15B]" />
                <span>{copy.nav[id]}</span>
              </button>
            );
          })}
          {onOpenAiAssistant && (
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAiAssistant();
              }}
              className="w-full min-h-[44px] flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#241B19] dark:text-[#E8DDC8] hover:bg-[#641D29]/10 dark:hover:bg-[#211B1D] cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-[#C5A15B]" />
              <span>{copy.aiTitle}</span>
            </button>
          )}
          {isAdmin && (
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdmin();
              }}
              className="w-full min-h-[44px] flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#241B19] dark:text-[#E8DDC8] hover:bg-[#641D29]/10 dark:hover:bg-[#211B1D] cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 text-[#C5A15B]" />
              <span>{adminPanelLabel}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenLogin();
            }}
            className="sm:hidden w-full min-h-[44px] mt-2 flex items-center justify-center gap-2 py-2.5 rounded-xl royal-glass-btn-gold text-sm font-semibold cursor-pointer"
          >
            <UserRound className="w-4 h-4 text-[#E0C58C]" />
            <span>{user ? shortUserName : copy.login}</span>
          </button>
        </div>
      )}
    </header>
  );
}
