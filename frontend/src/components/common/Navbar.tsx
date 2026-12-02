import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Flame, Menu, X, BookOpen, MessageSquare, Award, Hammer, ShieldCheck, LayoutDashboard, Globe, Settings, ChevronDown, Check } from 'lucide-react';
import { StudentProfile, Language } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { SettingsModal } from './SettingsModal';

interface NavbarProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
  profile: StudentProfile | null;
  onOpenOnboarding: () => void;
  onProfileReset?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute,
  onNavigate,
  profile,
  onOpenOnboarding,
  onProfileReset,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { language, setLanguage, t } = useLanguage();

  const navLinks = [
    { id: 'dashboard', label: t('nav.dashboard', 'Dashboard'), icon: LayoutDashboard },
    { id: 'learn', label: t('nav.learn', 'Learn AI'), icon: BookOpen },
    { id: 'chat', label: t('nav.chat', 'Ask Nova'), icon: MessageSquare },
    { id: 'quizzes', label: t('nav.quizzes', 'Quizzes'), icon: Award },
    { id: 'projects', label: t('nav.projects', 'Project Lab'), icon: Hammer },
    { id: 'responsible-ai', label: t('nav.responsibleAi', 'Responsible AI'), icon: ShieldCheck },
    { id: 'progress', label: t('nav.progress', 'Progress'), icon: Sparkles },
  ];

  const languagesList: Array<{ code: Language; label: string; script: string }> = [
    { code: 'en', label: 'English', script: 'EN' },
    { code: 'hi', label: 'हिन्दी', script: 'हिंदी' },
    { code: 'pa', label: 'ਪੰਜਾਬੀ', script: 'ਪੰਜਾਬੀ' },
  ];

  const currentLangObj = languagesList.find(l => l.code === language) || languagesList[0];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setLangDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNavClick = (route: string) => {
    onNavigate(route);
    setMobileMenuOpen(false);
  };

  const handleLanguageSelect = async (code: Language) => {
    await setLanguage(code);
    setLangDropdownOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-cream-50/90 backdrop-blur-md border-b border-charcoal-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <div
            onClick={() => handleNavClick('landing')}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-lavender-700 to-lavender-500 flex items-center justify-center text-white shadow-soft transition-transform group-hover:scale-105">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="font-extrabold text-base tracking-tight text-charcoal-900 block leading-tight">
                {t('nav.brandTitle', 'AI Guide')}
              </span>
              <span className="text-[10px] font-semibold text-lavender-700 block tracking-wide uppercase">
                {t('nav.brandSubtitle', 'User to Creator')}
              </span>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = currentRoute === link.id;
              const Icon = link.icon;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-lavender-100 text-lavender-900 shadow-xs'
                      : 'text-charcoal-600 hover:text-charcoal-900 hover:bg-cream-200/60'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-lavender-600' : 'text-charcoal-400'}`} />
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Right side controls: Language Switcher, Streak, Profile & Settings */}
          <div className="hidden sm:flex items-center gap-2.5">
            {/* Language Switcher Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-charcoal-200 bg-white hover:bg-cream-100 text-xs font-bold text-charcoal-700 shadow-xs transition-colors cursor-pointer"
                title="Change Learning Language"
              >
                <Globe className="w-3.5 h-3.5 text-lavender-600" />
                <span>{currentLangObj.script}</span>
                <ChevronDown className="w-3 h-3 text-charcoal-400" />
              </button>

              {langDropdownOpen && (
                <div className="absolute right-0 mt-2 w-44 rounded-2xl bg-white border border-charcoal-200 shadow-elevated p-1.5 z-50 animate-fadeIn">
                  <div className="px-2.5 py-1.5 text-[10px] font-bold uppercase text-charcoal-400 tracking-wider">
                    {t('nav.language', 'Language')}
                  </div>
                  {languagesList.map((lang) => {
                    const isSelected = language === lang.code;
                    return (
                      <button
                        key={lang.code}
                        onClick={() => handleLanguageSelect(lang.code)}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-lavender-50 text-lavender-900 font-bold'
                            : 'text-charcoal-700 hover:bg-cream-100'
                        }`}
                      >
                        <span>{lang.label}</span>
                        {isSelected && <Check className="w-3.5 h-3.5 text-lavender-600 stroke-[3]" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Streak Counter */}
            {profile && (
              <div
                title={`Current Learning Streak: ${profile.current_streak} days active`}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold shadow-xs"
              >
                <Flame className="w-3.5 h-3.5 text-amber-600 fill-amber-500 animate-pulse" />
                <span>{profile.current_streak} {t('nav.streak', 'Day Streak')}</span>
              </div>
            )}

            {/* Settings Button */}
            <button
              onClick={() => setSettingsOpen(true)}
              className="p-1.5 rounded-xl border border-charcoal-200 bg-white hover:bg-cream-100 text-charcoal-600 transition-colors cursor-pointer shadow-xs"
              title="Settings & Reset"
            >
              <Settings className="w-4 h-4" />
            </button>

            {/* Profile Button */}
            {profile ? (
              <button
                onClick={onOpenOnboarding}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-charcoal-200 bg-white hover:bg-cream-100 transition-colors text-xs font-semibold text-charcoal-700 cursor-pointer shadow-xs"
              >
                <div className="w-5 h-5 rounded-full bg-lavender-200 text-lavender-800 flex items-center justify-center text-[10px] font-bold">
                  {profile.name[0]?.toUpperCase() || 'E'}
                </div>
                <span className="max-w-[100px] truncate">{profile.name}</span>
              </button>
            ) : (
              <button
                onClick={onOpenOnboarding}
                className="px-4 py-2 rounded-xl bg-lavender-600 text-white text-xs font-semibold hover:bg-lavender-700 transition-colors shadow-soft cursor-pointer"
              >
                {t('nav.getStarted', 'Get Started')}
              </button>
            )}
          </div>

          {/* Mobile Hamburger Button */}
          <div className="lg:hidden flex items-center gap-2">
            {/* Quick Mobile Language pill */}
            <button
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className="flex items-center gap-1 px-2 py-1 rounded-lg border border-charcoal-200 bg-white text-xs font-bold text-charcoal-700"
            >
              <Globe className="w-3 h-3 text-lavender-600" />
              <span>{currentLangObj.script}</span>
            </button>

            {profile && (
              <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-[11px] font-bold">
                <Flame className="w-3 h-3 text-amber-600 fill-amber-500" />
                <span>{profile.current_streak}d</span>
              </div>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl border border-charcoal-200 text-charcoal-700 hover:bg-cream-200"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown for Language */}
        {langDropdownOpen && (
          <div className="sm:hidden bg-white border-b border-charcoal-200 p-2 space-y-1">
            {languagesList.map((lang) => (
              <button
                key={lang.code}
                onClick={() => handleLanguageSelect(lang.code)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold ${
                  language === lang.code
                    ? 'bg-lavender-100 text-lavender-900 font-bold'
                    : 'text-charcoal-700 hover:bg-cream-100'
                }`}
              >
                <span>{lang.label}</span>
                {language === lang.code && <Check className="w-3.5 h-3.5 text-lavender-600" />}
              </button>
            ))}
          </div>
        )}

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-cream-50 border-b border-charcoal-200 px-4 pt-2 pb-4 space-y-1 animate-fadeIn">
            {navLinks.map((link) => {
              const isActive = currentRoute === link.id;
              const Icon = link.icon;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-lavender-100 text-lavender-900'
                      : 'text-charcoal-700 hover:bg-cream-200'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-lavender-600' : 'text-charcoal-400'}`} />
                  {link.label}
                </button>
              );
            })}
            <div className="pt-2 border-t border-charcoal-200 space-y-2">
              <button
                onClick={() => {
                  setSettingsOpen(true);
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center justify-center gap-2 py-2 rounded-xl border border-charcoal-200 bg-white text-xs font-semibold text-charcoal-700"
              >
                <Settings className="w-3.5 h-3.5" />
                <span>{t('nav.settings', 'Settings')}</span>
              </button>
              <button
                onClick={() => {
                  onOpenOnboarding();
                  setMobileMenuOpen(false);
                }}
                className="w-full py-2.5 rounded-xl bg-lavender-600 text-white text-sm font-semibold text-center hover:bg-lavender-700 transition-colors"
              >
                {profile ? `${t('nav.editProfile', 'Edit Profile')} (${profile.name})` : t('nav.getStarted', 'Get Started')}
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Settings Modal */}
      <SettingsModal
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        onProfileReset={onProfileReset}
      />
    </>
  );
};
