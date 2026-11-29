import { useState } from 'react';
import { ViewType } from '../types';
import { ShoppingBag, User, LogOut, Menu, X, ArrowUpRight, Globe } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { useLanguage } from '../context/LanguageContext';

interface NavbarProps {
  currentView: ViewType;
  onNavigate: (view: ViewType) => void;
  cartCount: number;
  onOpenCart: () => void;
  onLogin?: () => void;
  isLoggedIn?: boolean;
  userName?: string;
  onLogout?: () => void;
  onFilterCatalog?: (category: 'drum_kit' | 'sample_pack' | 'preset_bank' | 'all') => void;
  activeCatalogCategory?: 'drum_kit' | 'sample_pack' | 'preset_bank' | 'all';
}

export default function Navbar({
  currentView,
  onNavigate,
  cartCount,
  onOpenCart,
  isLoggedIn = false,
  userName,
  onLogout,
  onFilterCatalog,
  activeCatalogCategory = 'all',
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { language, toggleLanguage, t } = useLanguage();

  const handleNavClick = (view: ViewType) => {
    onNavigate(view);
    setMobileMenuOpen(false);
  };

  const handleCategoryClick = (category: 'drum_kit' | 'sample_pack' | 'preset_bank' | 'all') => {
    if (onFilterCatalog) {
      onFilterCatalog(category);
    } else {
      onNavigate('catalog');
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-outline-variant/60 bg-background/85 backdrop-blur-md transition-colors duration-200">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between">
        
        {/* Brand Zone */}
        <div className="flex items-center gap-6 lg:gap-10">
          <button
            id="nav-logo"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2 group cursor-pointer focus:outline-none"
            aria-label="SONIC_LAB"
          >
            <div className="w-2 h-2 rounded-full bg-primary shrink-0 transition-transform group-hover:scale-125" />
            <span className="font-mono text-sm sm:text-base font-bold tracking-widest text-primary uppercase select-none">
              SONIC_LAB
            </span>
          </button>

          {/* Minimalist Desktop Navigation Links (with direct catalog category state change) */}
          <nav className="hidden md:flex items-center gap-5 lg:gap-6 font-mono text-xs uppercase tracking-wider">
            <button
              id="nav-link-browse"
              onClick={() => handleCategoryClick('all')}
              className={`transition-colors py-1 cursor-pointer select-none ${
                currentView === 'catalog' && activeCatalogCategory === 'all'
                  ? 'text-primary font-bold border-b-2 border-primary'
                  : 'text-neutral-500 hover:text-primary'
              }`}
            >
              {t.nav.catalog}
            </button>
            <button
              id="nav-link-drumkits"
              onClick={() => handleCategoryClick('drum_kit')}
              className={`transition-colors py-1 cursor-pointer select-none ${
                currentView === 'catalog' && activeCatalogCategory === 'drum_kit'
                  ? 'text-primary font-bold border-b-2 border-primary'
                  : 'text-neutral-500 hover:text-primary'
              }`}
            >
              {t.nav.drumKits}
            </button>
            <button
              id="nav-link-samples"
              onClick={() => handleCategoryClick('sample_pack')}
              className={`transition-colors py-1 cursor-pointer select-none ${
                currentView === 'catalog' && activeCatalogCategory === 'sample_pack'
                  ? 'text-primary font-bold border-b-2 border-primary'
                  : 'text-neutral-500 hover:text-primary'
              }`}
            >
              {t.nav.samples}
            </button>
            <button
              id="nav-link-serum"
              onClick={() => handleCategoryClick('preset_bank')}
              className={`transition-colors py-1 cursor-pointer select-none ${
                currentView === 'catalog' && activeCatalogCategory === 'preset_bank'
                  ? 'text-primary font-bold border-b-2 border-primary'
                  : 'text-neutral-500 hover:text-primary'
              }`}
            >
              {t.nav.presets}
            </button>
            <button
              id="nav-link-sell"
              onClick={() => handleNavClick('sell')}
              className={`transition-colors py-1 px-2.5 font-bold cursor-pointer select-none flex items-center gap-1.5 border ${
                currentView === 'sell'
                  ? 'border-primary bg-primary/10 text-primary'
                  : 'border-outline-variant/80 hover:border-primary text-neutral-700 dark:text-neutral-200 hover:text-primary'
              }`}
            >
              <span>+ {t.nav.publishKit}</span>
              <ArrowUpRight className="w-3 h-3 opacity-70" />
            </button>
          </nav>
        </div>

        {/* Minimalist Action Controls */}
        <div className="flex items-center gap-1 sm:gap-2">
          {/* Globe Language Switcher (Item 1: navbar com simbolo do globo para mudança de idioma) */}
          <button
            id="nav-btn-language"
            type="button"
            onClick={toggleLanguage}
            className="flex items-center gap-1.5 px-2 py-1.5 rounded-sm border border-neutral-200 dark:border-neutral-800 hover:border-black dark:hover:border-white text-neutral-700 dark:text-neutral-300 hover:text-primary transition-all cursor-pointer font-mono text-[11px] font-bold uppercase select-none"
            title={language === 'pt' ? 'Mudar para English (US)' : 'Switch to Português (BR)'}
            aria-label={t.common.switchLang}
          >
            <Globe className="w-3.5 h-3.5 text-primary shrink-0" />
            <span className="leading-none">{language.toUpperCase()}</span>
          </button>

          {/* Theme Toggle */}
          <ThemeToggle id="nav-theme-toggle" className="p-2" />

          {/* Minimal Cart Button */}
          <button
            id="nav-btn-cart"
            onClick={onOpenCart}
            className="relative p-2 text-neutral-600 dark:text-neutral-300 hover:text-primary transition-colors cursor-pointer"
            title={t.nav.cart}
            aria-label={t.nav.cart}
          >
            <ShoppingBag className="w-4 h-4" />
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-primary text-on-primary text-[10px] font-mono font-bold flex items-center justify-center tabular-nums leading-none">
                {cartCount}
              </span>
            )}
          </button>

          {/* Divider */}
          <div className="h-4 w-[1px] bg-outline-variant/60 mx-1 hidden sm:block" />

          {/* Auth State Controls */}
          {isLoggedIn ? (
            <div className="flex items-center gap-1 sm:gap-2">
              <button
                id="nav-btn-profile"
                onClick={() => handleNavClick('profile')}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer ${
                  currentView === 'profile'
                    ? 'text-primary font-bold'
                    : 'text-neutral-600 dark:text-neutral-300 hover:text-primary'
                }`}
                title={t.nav.profile}
              >
                <User className="w-3.5 h-3.5" />
                <span className="max-w-[100px] truncate hidden sm:inline">
                  {userName || t.nav.producer}
                </span>
              </button>

              {onLogout && (
                <button
                  id="nav-btn-logout"
                  onClick={onLogout}
                  className="p-2 text-neutral-400 hover:text-primary transition-colors cursor-pointer"
                  title={t.nav.logout}
                  aria-label={t.nav.logout}
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          ) : (
            <div className="flex items-center">
              <button
                id="nav-btn-login"
                onClick={() => handleNavClick('login')}
                className={`hidden sm:block px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider transition-all cursor-pointer border ${
                  currentView === 'login'
                    ? 'border-primary bg-primary text-on-primary font-bold'
                    : 'border-outline-variant text-neutral-700 dark:text-neutral-300 hover:border-primary hover:text-primary'
                }`}
              >
                {t.nav.login}
              </button>
            </div>
          )}

          {/* Mobile Menu Hamburger */}
          <button
            id="nav-mobile-toggle"
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden min-h-[44px] min-w-[44px] flex items-center justify-center p-2 text-neutral-600 dark:text-neutral-300 hover:text-primary transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? t.auth.close : t.nav.fullCatalog}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-outline-variant/60 bg-background/98 backdrop-blur-2xl px-5 py-4 space-y-2 font-mono text-xs uppercase tracking-wider animate-in fade-in slide-in-from-top-2 duration-150 shadow-2xl">
          <button
            onClick={() => handleCategoryClick('all')}
            className="w-full text-left py-2.5 px-1 text-neutral-800 dark:text-neutral-200 hover:text-primary flex items-center justify-between border-b border-outline-variant/40"
          >
            <span className="font-bold">{t.nav.fullCatalog}</span>
            <span className="text-neutral-400">&rarr;</span>
          </button>
          
          <div className="grid grid-cols-3 gap-2 py-1 text-[11px]">
            <button
              onClick={() => handleCategoryClick('drum_kit')}
              className={`py-2 px-2 text-center transition-colors border ${
                activeCatalogCategory === 'drum_kit'
                  ? 'bg-primary text-on-primary font-bold border-primary'
                  : 'bg-neutral-100 dark:bg-neutral-800/80 text-neutral-600 dark:text-neutral-400 hover:text-primary border-outline-variant/60'
              }`}
            >
              {t.nav.drumKits}
            </button>
            <button
              onClick={() => handleCategoryClick('sample_pack')}
              className={`py-2 px-2 text-center transition-colors border ${
                activeCatalogCategory === 'sample_pack'
                  ? 'bg-primary text-on-primary font-bold border-primary'
                  : 'bg-neutral-100 dark:bg-neutral-800/80 text-neutral-600 dark:text-neutral-400 hover:text-primary border-outline-variant/60'
              }`}
            >
              {t.nav.samples}
            </button>
            <button
              onClick={() => handleCategoryClick('preset_bank')}
              className={`py-2 px-2 text-center transition-colors border ${
                activeCatalogCategory === 'preset_bank'
                  ? 'bg-primary text-on-primary font-bold border-primary'
                  : 'bg-neutral-100 dark:bg-neutral-800/80 text-neutral-600 dark:text-neutral-400 hover:text-primary border-outline-variant/60'
              }`}
            >
              {t.nav.presets}
            </button>
          </div>

          <button
            onClick={() => handleNavClick('sell')}
            className="w-full text-left py-2.5 px-1 font-bold text-neutral-900 dark:text-neutral-100 hover:text-primary flex items-center justify-between border-b border-outline-variant/40"
          >
            <span className="flex items-center gap-1.5 text-primary">
              <span>+ {t.nav.publishKit}</span>
            </span>
            <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400" />
          </button>

          <button
            onClick={() => {
              onOpenCart();
              setMobileMenuOpen(false);
            }}
            className="w-full text-left py-2.5 px-1 text-neutral-800 dark:text-neutral-200 hover:text-primary flex items-center justify-between border-b border-outline-variant/40"
          >
            <span className="flex items-center gap-2">
              <ShoppingBag className="w-3.5 h-3.5 text-neutral-500" />
              <span>{t.nav.cart}</span>
            </span>
            {cartCount > 0 ? (
              <span className="px-2 py-0.5 rounded-full bg-primary text-on-primary text-[10px] font-bold">
                {cartCount}
              </span>
            ) : (
              <span className="text-neutral-400 text-[10px]">{t.nav.emptyCart}</span>
            )}
          </button>

          {isLoggedIn ? (
            <div className="pt-2 flex flex-col gap-2">
              <button
                onClick={() => handleNavClick('profile')}
                className="w-full text-left py-2 px-1 text-neutral-700 dark:text-neutral-300 hover:text-primary flex items-center justify-between"
              >
                <span>{t.nav.profile} ({userName || t.nav.producer})</span>
                <User className="w-3.5 h-3.5 text-neutral-400" />
              </button>
              {onLogout && (
                <button
                  onClick={() => {
                    onLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-2 px-1 text-left text-red-500 dark:text-red-400 text-[11px] flex items-center justify-between"
                >
                  <span>{t.nav.logout}</span>
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          ) : (
            <div className="pt-2">
              <button
                onClick={() => handleNavClick('login')}
                className="w-full py-2.5 border border-primary bg-primary text-on-primary text-center font-mono text-xs uppercase tracking-wider font-bold"
              >
                {t.auth.loginButton} / {t.auth.signUpButton}
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
