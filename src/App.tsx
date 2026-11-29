/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, Component, ReactNode, ErrorInfo } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Sparkles, Terminal, X, CheckCircle, Info } from 'lucide-react';

// Data & Types
import { INITIAL_KITS, DEFAULT_PROFILE, PURCHASED_KITS_MOCK } from './data';
import { Kit, UserProfile, ViewType } from './types';
import {
  clearAuthToken,
  getAuthToken,
  isValidAuthSession,
  rememberUserName,
  resolveUserFromBackend,
} from './utils/authService';
import { apiSearchSoundKits, apiGetMySoundKits, soundKitResponseToKit } from './utils/soundKitService';

// Shared Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SonarGrid from './components/SonarGrid';
import { CartModal, InfoModal } from './components/Modals';
import GlobalAudioPlayer from './components/GlobalAudioPlayer';
import { audioPlayer } from './utils/audioPlayer';

// Page Views
import HomeView from './components/HomeView';
import CatalogView from './components/CatalogView';
import SellView from './components/SellView';
import DetailsView from './components/DetailsView';
import ProfileView from './components/ProfileView';
import LoginView from './components/LoginView';
import RegisterView from './components/RegisterView';
import { useLanguage } from './context/LanguageContext';

interface ErrorBoundaryProps {
  children: ReactNode;
  errorTitle: string;
  unexpectedError: string;
  reloadLabel: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  override state: ErrorBoundaryState = { hasError: false, error: null };

  constructor(props: ErrorBoundaryProps) {
    super(props);
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  override componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('[SONIC_LAB ErrorBoundary]', error, errorInfo);
  }

  override render() {
    if (this.state.hasError) {
      return (
        <div className="w-full max-w-xl mx-auto my-16 p-6 border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-center space-y-4 shadow-xl">
          <div className="w-3 h-3 rounded-full bg-amber-500 mx-auto" />
          <h3 className="font-sans text-base font-bold text-primary">{this.props.errorTitle}</h3>
          <p className="text-xs text-neutral-500 font-mono">
            {this.state.error?.message || this.props.unexpectedError}
          </p>
          <button
            onClick={() => {
              this.setState({ hasError: false, error: null });
              window.location.reload();
            }}
            className="px-4 py-2 bg-black dark:bg-white text-white dark:text-black text-xs font-mono uppercase font-bold cursor-pointer"
          >
            {this.props.reloadLabel}
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

// Legacy mock IDs to exclude
const MOCK_KIT_IDS = new Set([
  'industrial-tech-vol1',
  'minimal-house-kit',
  'raw-foundations',
  'liquid-dnb-essentials',
  'vintage-synth-chords',
  'ethereal-voices',
  'dust-tape-noise',
  'serum-bass-archive',
  'analog-keys-v2',
  'industrial-tension-vol1',
  'mock-sk-001',
  'mock-sk-002',
  'mock-sk-003',
]);

const isDemoMockKit = (k: Kit): boolean => {
  if (MOCK_KIT_IDS.has(k.id)) return true;
  const titleUpper = (k.title || '').trim().toUpperCase();
  if (
    titleUpper === 'INDUSTRIAL TENSION VOL. 1' ||
    titleUpper === 'ANALOG DRIFT TRAP DRUMS' ||
    titleUpper === 'SERUM CYBERNETIC PRESETS' ||
    titleUpper.includes('INDUSTRIAL TENSION') ||
    titleUpper.includes('ANALOG DRIFT') ||
    titleUpper.includes('SERUM CYBERNETIC')
  ) {
    return true;
  }
  return false;
};

export default function App() {
  const { t } = useLanguage();
  // Navigation States
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [selectedKitId, setSelectedKitId] = useState<string>('');
  const [catalogCategoryFilter, setCatalogCategoryFilter] = useState<'drum_kit' | 'sample_pack' | 'preset_bank' | 'all'>('all');
  const [registeredEmail, setRegisteredEmail] = useState<string>('');
  const [loginSuccessNotice, setLoginSuccessNotice] = useState<string | null>(null);

  // Floating Auth Modal State
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register' | 'forgot-password' | 'reset-password'>('login');
  const [activeResetToken, setActiveResetToken] = useState<string | null>(null);

  // Authentication State (validates real non-mock, non-expired JWT)
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => isValidAuthSession());

  // Master Sound Kits List (sourced from MongoDB backend)
  const [kits, setKits] = useState<Kit[]>(() => {
    try {
      localStorage.removeItem('sonic_lab_kits');
    } catch {
      // ignore
    }
    return [];
  });
  const [myKitIds, setMyKitIds] = useState<Set<string>>(() => new Set());

  // User Profile
  const [profile, setProfile] = useState<UserProfile>(() => {
    if (!isValidAuthSession()) {
      return DEFAULT_PROFILE;
    }
    try {
      const saved = localStorage.getItem('sonic_lab_profile');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.name !== 'ALEXANDER_VOID') {
          const sanitizedName =
            typeof parsed.name !== 'string' ||
            !parsed.name ||
            parsed.name.includes('@') ||
            parsed.name === 'PRODUCER'
              ? ''
              : parsed.name;
          return { ...DEFAULT_PROFILE, ...parsed, name: sanitizedName };
        }
      }
    } catch {
      // ignore
    }
    return DEFAULT_PROFILE;
  });

  // Sync catalog with backend API on mount (database is source of truth)
  useEffect(() => {
    let active = true;
    apiSearchSoundKits({ page: 0, size: 50 })
      .then((res) => {
        if (!active) return;
        const backendKits = (res?.content || [])
          .map(soundKitResponseToKit)
          .filter((k) => !isDemoMockKit(k));
        setKits(backendKits);
      })
      .catch((err) => {
        console.warn('[SONIC_LAB] Falha ao carregar SoundKits do servidor:', err);
      });
    return () => {
      active = false;
    };
  }, []);

  // Resolve real user name & producer kits from backend when logged in
  useEffect(() => {
    if (!isLoggedIn) {
      setMyKitIds(new Set());
      return;
    }

    const token = getAuthToken();
    if (!token || !isValidAuthSession()) {
      setIsLoggedIn(false);
      setProfile(DEFAULT_PROFILE);
      return;
    }

    let active = true;

    const needsNameResolution =
      !profile.name ||
      profile.name === 'PRODUCER' ||
      profile.name === DEFAULT_PROFILE.name ||
      profile.name.includes('@');

    if (needsNameResolution) {
      resolveUserFromBackend(token, profile.email).then((resolved) => {
        if (!active) return;
        if (resolved.name && !resolved.name.includes('@')) {
          setProfile((prev) => ({
            ...prev,
            name: resolved.name || prev.name,
            email: resolved.email || prev.email,
            role: resolved.role || prev.role,
          }));
        }
      });
    }

    apiGetMySoundKits(0, 50)
      .then((res) => {
        if (!active) return;
        const myKits = (res?.content || [])
          .map(soundKitResponseToKit)
          .filter((k) => !isDemoMockKit(k));
        setMyKitIds(new Set(myKits.map((k) => k.id)));
        if (myKits.length > 0) {
          setKits((prev) => {
            const byId = new Map(prev.map((k) => [k.id, k]));
            myKits.forEach((mk) => byId.set(mk.id, mk));
            return Array.from(byId.values());
          });

          const knownCreatorFromKits = myKits.find(
            (mk) =>
              mk.creator &&
              !mk.creator.includes('@') &&
              mk.creator.toUpperCase() !== 'PRODUCER' &&
              mk.creator.toUpperCase() !== 'PRODUTOR'
          )?.creator;

          if (knownCreatorFromKits) {
            setProfile((prev) => {
              const isGeneric =
                !prev.name ||
                prev.name === 'PRODUCER' ||
                prev.name === DEFAULT_PROFILE.name ||
                prev.name.includes('@');
              if (!isGeneric) return prev;
              if (prev.email) rememberUserName(prev.email, knownCreatorFromKits);
              return { ...prev, name: knownCreatorFromKits };
            });
          }
        }
      })
      .catch((err) => {
        const msg = err instanceof Error ? err.message : '';
        if (msg.includes('401') || msg.includes('403') || msg.includes('não autenticada')) {
          clearAuthToken();
          setIsLoggedIn(false);
          setProfile(DEFAULT_PROFILE);
        }
      });

    return () => {
      active = false;
    };
  }, [isLoggedIn]);

  // Purchased inventory tracker
  const [purchasedKits, setPurchasedKits] = useState<Kit[]>(() => {
    try {
      const saved = localStorage.getItem('sonic_lab_purchased');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Cart State Management
  const [cart, setCart] = useState<Kit[]>(() => {
    const saved = localStorage.getItem('sonic_lab_cart');
    return saved ? JSON.parse(saved) : [];
  });

  // Interface open states
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [infoTopic, setInfoTopic] = useState<string | null>(null);
  
  // Custom toast notification system
  const [notification, setNotification] = useState<string | null>(null);

  // Module 4: Global Audio Player & Waveform State
  const [activeAudioKit, setActiveAudioKit] = useState<Kit | null>(null);
  const [isAudioPlaying, setIsAudioPlaying] = useState<boolean>(false);

  // Sync with audioPlayer events
  useEffect(() => {
    const unsubPlay = audioPlayer.on('play', () => {
      const playingId = audioPlayer.getPlayingKitId();
      if (playingId) {
        const found = kits.find((k) => k.id === playingId);
        if (found) {
          setActiveAudioKit(found);
        }
      }
      setIsAudioPlaying(true);
    });

    const unsubPause = audioPlayer.on('pause', () => {
      setIsAudioPlaying(false);
    });

    const unsubStop = audioPlayer.on('stop', () => {
      setIsAudioPlaying(false);
    });

    const unsubEnd = audioPlayer.on('ended', () => {
      setIsAudioPlaying(false);
    });

    return () => {
      unsubPlay();
      unsubPause();
      unsubStop();
      unsubEnd();
    };
  }, [kits]);

  // Spacebar play/pause shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        const target = e.target as HTMLElement;
        const isInput =
          target &&
          (target.tagName === 'INPUT' ||
            target.tagName === 'TEXTAREA' ||
            target.isContentEditable);
        if (!isInput && activeAudioKit) {
          e.preventDefault();
          if (isAudioPlaying) {
            audioPlayer.pause();
          } else {
            audioPlayer.playKit(activeAudioKit);
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeAudioKit, isAudioPlaying]);

  const handleToggleGlobalAudio = (kit: Kit) => {
    if (activeAudioKit?.id === kit.id && isAudioPlaying) {
      audioPlayer.pause();
    } else {
      setActiveAudioKit(kit);
      audioPlayer.playKit(kit);
    }
  };

  const handleCloseGlobalPlayer = () => {
    audioPlayer.stop();
    setActiveAudioKit(null);
  };

  // Clear obsolete mock profiles if present
  useEffect(() => {
    try {
      const savedProfile = localStorage.getItem('sonic_lab_profile');
      if (savedProfile) {
        const parsed = JSON.parse(savedProfile);
        if (parsed?.name === 'ALEXANDER_VOID') {
          localStorage.removeItem('sonic_lab_profile');
          localStorage.removeItem('sonic_lab_auth');
          localStorage.removeItem('sonic_lab_purchased');
          setProfile(DEFAULT_PROFILE);
          setIsLoggedIn(false);
          setPurchasedKits([]);
        }
      }
    } catch {
      // ignore
    }
  }, []);

  // Syncing state to local storage
  useEffect(() => {
    if (isLoggedIn) {
      localStorage.setItem('sonic_lab_profile', JSON.stringify(profile));
    }
  }, [profile, isLoggedIn]);

  useEffect(() => {
    localStorage.setItem('sonic_lab_purchased', JSON.stringify(purchasedKits));
  }, [purchasedKits]);

  useEffect(() => {
    localStorage.setItem('sonic_lab_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('sonic_lab_auth', JSON.stringify(isLoggedIn));
  }, [isLoggedIn]);

  // Dispatch live notification toasts
  const triggerNotification = (text: string) => {
    setNotification(text);
    setTimeout(() => {
      setNotification((prev) => (prev === text ? null : prev));
    }, 4000);
  };

  // Login handler
  const handleLoginSuccess = (userData: Partial<UserProfile> & { email?: string; token?: string }) => {
    const cleanIncomingName =
      userData.name && !userData.name.includes('@') ? userData.name.trim() : '';

    setProfile((prev) => {
      const isDifferentAccount =
        Boolean(prev.email && userData.email && prev.email.toLowerCase() !== userData.email.toLowerCase());
      const base = isDifferentAccount || prev.name === DEFAULT_PROFILE.name ? DEFAULT_PROFILE : prev;
      return {
        ...base,
        name: cleanIncomingName || (base.name && !base.name.includes('@') && base.name !== 'PRODUCER' ? base.name : ''),
        role: userData.role || base.role,
        location: userData.location || base.location,
        bio: userData.bio || base.bio,
        avatar: userData.avatar || base.avatar,
        email: userData.email || base.email,
        token: userData.token || base.token,
      };
    });
    setIsLoggedIn(true);
    triggerNotification(t.app.signedIn);
    setIsAuthModalOpen(false);
  };

  // Logout handler
  const handleLogout = () => {
    clearAuthToken();
    setIsLoggedIn(false);
    setMyKitIds(new Set());
    setProfile(DEFAULT_PROFILE);
    localStorage.removeItem('sonic_lab_auth');
    localStorage.removeItem('sonic_lab_profile');
    triggerNotification(t.app.loggedOut);
    handleNavigate('home');
  };

  // Add to Cart
  const handleAddToCart = (kitToAdd: Kit) => {
    const isAlreadyInCart = cart.some((k) => k.id === kitToAdd.id);
    if (isAlreadyInCart) {
      triggerNotification(`"${kitToAdd.title}" counts as already inside the cart!`);
      return;
    }
    setCart((prev) => [...prev, kitToAdd]);
    triggerNotification(`Added: "${kitToAdd.title}" successfully loaded in the Cart.`);
  };

  // Remove from Cart
  const handleRemoveFromCart = (kitId: string) => {
    setCart((prev) => prev.filter((k) => k.id !== kitId));
    triggerNotification('Sound asset removed from your cart selection');
  };

  // Express checkout
  const handleExpressBuy = (kit: Kit) => {
    const isAlreadyPurchased = purchasedKits.some((k) => k.title.toUpperCase() === kit.title.toUpperCase());
    if (isAlreadyPurchased) {
      setCurrentView('profile');
      triggerNotification(`"${kit.title}" is already loaded in your inventory dashboard.`);
      return;
    }
    // Express direct append
    setPurchasedKits((prev) => [kit, ...prev]);
    setCurrentView('profile');
    triggerNotification(`Success! Express checkout for "${kit.title}" cleared. Download is active!`);
  };

  // Bulk Cart Checkout simulation callback
  const handleCartCheckoutCompleted = (email: string) => {
    // Append all checkout items dynamically to the purchased kits list
    setPurchasedKits((prev) => {
      const uniqueNewKits = cart.filter(
        (cartKit) => !prev.some((pk) => pk.title.toUpperCase() === cartKit.title.toUpperCase())
      );
      return [...uniqueNewKits, ...prev];
    });
    setCart([]);
    triggerNotification(`Checkout Complete! All download credentials dispatched to: ${email}`);
  };

  // Post / Publish Custom Sound kit
  const handlePublishNewKit = (newKit: Kit) => {
    setKits((prev) => [newKit, ...prev.filter((k) => k.id !== newKit.id)]);
    setMyKitIds((prev) => new Set(prev).add(newKit.id));
    if (
      newKit.creator &&
      !newKit.creator.includes('@') &&
      newKit.creator.toUpperCase() !== 'PRODUCER' &&
      newKit.creator.toUpperCase() !== 'PRODUTOR' &&
      (profile.name === 'PRODUCER' || !profile.name)
    ) {
      if (profile.email) rememberUserName(profile.email, newKit.creator);
      setProfile((prev) => ({ ...prev, name: newKit.creator }));
    }
    triggerNotification(`MARCA REGISTRADA: Published "${newKit.title}" securely to active seller catalog.`);
  };

  // Delete / deactivate custom sound kit
  const handleDeleteKit = (kitId: string) => {
    setKits((prev) => prev.filter((k) => k.id !== kitId));
    setMyKitIds((prev) => {
      const next = new Set(prev);
      next.delete(kitId);
      return next;
    });
    triggerNotification('SoundKit removido com sucesso da listagem.');
  };

  // Navigation controller with visual screen refocusing
  const handleNavigate = (view: ViewType) => {
    if (view === 'login' || view === 'register') {
      setAuthModalMode(view === 'register' ? 'register' : 'login');
      setIsAuthModalOpen(true);
      return;
    }
    setLoginSuccessNotice(null);
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Dedicated filter handler when clicking DrumKits / Samples / Presets (Item 3: drumkits/samplepacks/serumbanks mudando o estado do catálogo)
  const handleFilterCatalog = (category: 'drum_kit' | 'sample_pack' | 'preset_bank' | 'all') => {
    setCatalogCategoryFilter(category);
    setCurrentView('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Called when user registers a new account successfully
  const handleRegisterSuccess = (email: string) => {
    setRegisteredEmail(email);
    setLoginSuccessNotice(t.app.accountCreatedLogin);
    setAuthModalMode('login');
    triggerNotification(t.app.accountCreatedContinue);
  };

  const handleSelectKitDetails = (id: string) => {
    setSelectedKitId(id);
    handleNavigate('details');
  };

  // Fetching parameters
  const currentDetailsKit = kits.find((k) => k.id === selectedKitId) || kits[0];

  // Sounds published by the current active profile
  const creatorPublishedKits = kits.filter(
    (k) =>
      myKitIds.has(k.id) ||
      (Boolean(k.creator) &&
        Boolean(profile.name) &&
        profile.name !== 'PRODUCER' &&
        k.creator.toUpperCase() === profile.name.toUpperCase())
  );

  return (
    <div className="bg-background text-on-background font-sans min-h-screen flex flex-col antialiased selection:bg-black selection:text-white dark:selection:bg-white dark:selection:text-black transition-colors duration-200 relative">
      
      {/* Background SonarGrid field with ultra-fine minimalist dots */}
      <div
        id="app-sonar-grid-bg"
        className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
        aria-hidden="true"
      >
        <SonarGrid
          id="global-sonar-grid"
          spacing={24}
          dotRadius={0.65}
          baseOpacity={0.12}
          trackCursor={true}
          cursorRadius={90}
          cursorDecay={0.05}
          listenWindowMove={true}
          pingEvery={0}
          speed={220}
          ringWidth={50}
          amplitude={0.8}
          interactive={true}
          listenWindowClicks={true}
          seedPing={false}
          className="w-full h-full"
        />
        {/* Subtle radial wash overlay to keep typography sharp and legible while letting waves glide underneath */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_50%_35%,transparent_0%,var(--color-background)_100%)] opacity-60"
        />
      </div>

      {/* Main Site Container */}
      <div
        id="main-app-content"
        className={`relative z-10 flex flex-col flex-grow min-h-screen transition-all duration-300 ${
          activeAudioKit ? 'pb-24 md:pb-28' : ''
        }`}
      >
        {/* Toast Notification Alert */}
        <AnimatePresence>
          {notification && (
            <motion.div
              initial={{ opacity: 0, y: -24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-[#1e222b] text-white px-5 py-3 border border-white/20 font-mono text-xs flex items-center gap-3 shadow-2xl rounded-none max-w-md w-11/12 sm:w-auto"
            >
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping shrink-0" />
              <div className="flex-grow leading-tight">{notification}</div>
              <button
                onClick={() => setNotification(null)}
                className="hover:bg-neutral-800 p-0.5 rounded shrink-0 cursor-pointer"
                title={t.auth.close}
              >
                <X className="w-4 h-4 text-white" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Top sticky navbar with Globe Language and Category Filters */}
        <Navbar
          currentView={currentView}
          onNavigate={handleNavigate}
          cartCount={cart.length}
          onOpenCart={() => setIsCartOpen(true)}
          onLogin={() => {
            setAuthModalMode('login');
            setIsAuthModalOpen(true);
          }}
          isLoggedIn={isLoggedIn}
          userName={profile.name}
          onLogout={handleLogout}
          onFilterCatalog={handleFilterCatalog}
          activeCatalogCategory={catalogCategoryFilter}
        />

        {/* Main Container workspace with smooth transitions and margins */}
        <main className="flex-grow w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 py-4 sm:py-6 mb-16 relative z-10">
          {/* Content routing rendering with ErrorBoundary and smooth transition */}
          <ErrorBoundary
            errorTitle={t.app.renderErrorTitle}
            unexpectedError={t.app.unexpectedError}
            reloadLabel={t.app.reload}
          >
            <AnimatePresence initial={false}>
              <motion.div
                key={currentView === 'details' ? `details-${selectedKitId}` : currentView}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="w-full"
              >
                {/* View Switching */}
                {currentView === 'home' && (
                  <HomeView
                    kits={kits}
                    onSelectKit={handleSelectKitDetails}
                    onNavigate={handleNavigate}
                    onAddToCart={handleAddToCart}
                    onFilterCatalog={handleFilterCatalog}
                  />
                )}

                {currentView === 'catalog' && (
                  <CatalogView
                    kits={kits}
                    onSelectKit={handleSelectKitDetails}
                    onAddToCart={handleAddToCart}
                    initialCategory={catalogCategoryFilter}
                  />
                )}

                {currentView === 'sell' && (
                  <SellView
                    onPublish={handlePublishNewKit}
                    onNavigate={handleNavigate}
                    creatorName={profile.name}
                    isLoggedIn={isLoggedIn}
                  />
                )}

                {currentView === 'details' && (
                  currentDetailsKit ? (
                    <DetailsView
                      kit={currentDetailsKit}
                      onBack={() => handleNavigate('catalog')}
                      onAddToCart={handleAddToCart}
                      onBuyNow={handleExpressBuy}
                      isInCart={cart.some((k) => k.id === currentDetailsKit.id)}
                    />
                  ) : (
                    <div className="py-24 text-center border-2 border-dashed border-neutral-200 dark:border-neutral-800 flex flex-col items-center justify-center gap-4">
                      <h3 className="font-sans text-lg font-bold uppercase text-primary">{t.app.noKitSelected}</h3>
                      <p className="font-sans text-xs text-neutral-500 max-w-sm">{t.app.publishPrompt}</p>
                      <button
                        onClick={() => handleNavigate('sell')}
                        className="px-6 py-2.5 bg-black dark:bg-white text-white dark:text-black font-mono text-xs uppercase font-bold tracking-wider cursor-pointer"
                      >
                        + {t.app.publishFirst}
                      </button>
                    </div>
                  )
                )}

                {currentView === 'profile' && (
                  <ProfileView
                    profile={profile}
                    purchasedKits={purchasedKits}
                    creatorKits={creatorPublishedKits}
                    onUpdateProfile={(updated) => {
                      if (updated.name && !updated.name.includes('@') && (updated.email || profile.email)) {
                        rememberUserName(updated.email || profile.email || '', updated.name);
                      }
                      setProfile((prev) => ({ ...prev, ...updated }));
                    }}
                    onSelectKit={handleSelectKitDetails}
                    onShowNotification={triggerNotification}
                    onDeleteKit={handleDeleteKit}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </ErrorBoundary>
        </main>

        {/* Footer layout */}
        <Footer
          onNavigate={handleNavigate}
          onOpenModal={(topic) => setInfoTopic(topic)}
        />

        {/* Modal flutuante de Login e Cadastro sobre a tela principal com fundo incolor e blur opaco */}
        <AnimatePresence>
          {isAuthModalOpen && (
            <motion.div
              id="auth-floating-modal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
            >
              {/* Fundo incolor e com blur para deixar o fundo opaco */}
              <div
                id="auth-floating-backdrop"
                className="fixed inset-0 bg-black/40 dark:bg-black/60 backdrop-blur-md transition-all cursor-pointer"
                onClick={() => setIsAuthModalOpen(false)}
                aria-hidden="true"
              />

              {/* Janela flutuante */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 12 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
                className="relative z-10 w-full max-w-[900px] my-auto"
              >
                {authModalMode !== 'register' ? (
                  <LoginView
                    onLoginSuccess={handleLoginSuccess}
                    onNavigate={(view) => {
                      if (view === 'register') {
                        setAuthModalMode('register');
                      } else {
                        setIsAuthModalOpen(false);
                        handleNavigate(view);
                      }
                    }}
                    onClose={() => {
                      setIsAuthModalOpen(false);
                      setActiveResetToken(null);
                    }}
                    currentProfile={profile}
                    isAlreadyLoggedIn={isLoggedIn}
                    onLogout={handleLogout}
                    initialEmail={registeredEmail}
                    initialSuccessMessage={loginSuccessNotice}
                    isModal={true}
                    initialMode={authModalMode}
                    initialResetToken={activeResetToken}
                  />
                ) : (
                  <RegisterView
                    onRegisterSuccess={handleRegisterSuccess}
                    onNavigate={(view) => {
                      if (view === 'login') {
                        setAuthModalMode('login');
                      } else {
                        setIsAuthModalOpen(false);
                        handleNavigate(view);
                      }
                    }}
                    onClose={() => {
                      setIsAuthModalOpen(false);
                      setActiveResetToken(null);
                    }}
                    onLoginSuccess={handleLoginSuccess}
                    isModal={true}
                  />
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Cart checkout popup controller */}
      <CartModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartKits={cart}
        onRemoveFromCart={handleRemoveFromCart}
        onCheckout={handleCartCheckoutCompleted}
      />

      {/* Informational dialogue cards controller */}
      <InfoModal
        isOpen={infoTopic !== null}
        title={infoTopic || ''}
        topic={infoTopic || ''}
        onClose={() => setInfoTopic(null)}
      />

      {/* Module 4: Sticky Global Audio Player Dock */}
      <GlobalAudioPlayer
        activeKit={activeAudioKit}
        isPlaying={isAudioPlaying}
        onTogglePlay={handleToggleGlobalAudio}
        onClose={handleCloseGlobalPlayer}
        onViewDetails={handleSelectKitDetails}
        onAddToCart={handleAddToCart}
        isKitInCart={activeAudioKit ? cart.some((c) => c.id === activeAudioKit.id) : false}
      />
    </div>
  );
}
