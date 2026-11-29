import { Kit } from '../types';
import { Play, Pause, ChevronRight, Volume2, Plus, Headphones } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import VinylRecord from './VinylRecord';
import MorphingText from './MorphingText';
import Waveform from './Waveform';
import { audioPlayer } from '../utils/audioPlayer';
import { useLanguage } from '../context/LanguageContext';

interface HomeViewProps {
  kits: Kit[];
  onSelectKit: (id: string) => void;
  onNavigate: (view: any) => void;
  onAddToCart: (kit: Kit) => void;
  onFilterCatalog?: (category: 'drum_kit' | 'sample_pack' | 'preset_bank' | 'all') => void;
}

export default function HomeView({
  kits,
  onSelectKit,
  onNavigate,
  onAddToCart,
  onFilterCatalog,
}: HomeViewProps) {
  const { t } = useLanguage();
  // Sync with global audio player state
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [playProgress, setPlayProgress] = useState<{ [key: string]: number }>({});

  useEffect(() => {
    const unsubPlay = audioPlayer.on('play', () => {
      setPlayingId(audioPlayer.getPlayingKitId());
    });

    const unsubPause = audioPlayer.on('pause', () => {
      if (!audioPlayer.isPlayingNow()) {
        setPlayingId(null);
      }
    });

    const unsubStop = audioPlayer.on('stop', () => {
      setPlayingId(null);
    });

    const unsubTime = audioPlayer.on('timeupdate', () => {
      const currentId = audioPlayer.getPlayingKitId();
      if (currentId) {
        setPlayProgress((prev) => ({
          ...prev,
          [currentId]: audioPlayer.getProgress() * 100,
        }));
      }
    });

    const unsubEnd = audioPlayer.on('ended', () => {
      setPlayingId(null);
    });

    return () => {
      unsubPlay();
      unsubPause();
      unsubStop();
      unsubTime();
      unsubEnd();
    };
  }, []);

  const handlePlayDemo = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (playingId === id && audioPlayer.isPlayingNow()) {
      audioPlayer.pause();
      setPlayingId(null);
    } else {
      const kit = kits.find((k) => k.id === id);
      if (kit) {
        setPlayingId(id);
        audioPlayer.playKit(kit);
      }
    }
  };

  // Curate Drum Kits
  const drumKits = kits.filter((k) => k.category === 'drum_kit');
  
  // Curate Sample Packs
  const samplePacks = kits.filter((k) => k.category === 'sample_pack');

  return (
    <div className="w-full flex flex-col gap-16 md:gap-24">
      {/* Hero Header */}
      <header className="w-full py-10 sm:py-16 md:py-24 max-w-[1440px] mx-auto flex flex-col items-center justify-center text-center px-4 animate-fade-in">
        <h1 className="font-sans text-3xl sm:text-5xl md:text-7xl font-extrabold max-w-[950px] mb-6 sm:mb-8 text-primary tracking-tighter uppercase leading-tight flex flex-col items-center">
          <span className="block mb-1 sm:mb-2">{t.home.heroTitlePrefix}</span>
          <MorphingText
            texts={[
              'production.',
              'drum kits.',
              'sample packs.',
              'serum presets.',
              'sound design.',
            ]}
            morphTime={1.5}
            cooldownTime={0.8}
            className="h-10 sm:h-16 md:h-20 w-full max-w-[900px] text-3xl sm:text-5xl md:text-7xl text-neutral-500 dark:text-neutral-400 font-extrabold tracking-tighter uppercase text-center"
          />
        </h1>
        <p className="font-sans text-sm sm:text-base md:text-lg text-neutral-500 dark:text-neutral-400 max-w-[600px] mb-8 sm:mb-10 leading-relaxed font-normal px-2">
          {t.home.heroSubtitle}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <button
            onClick={() => onFilterCatalog ? onFilterCatalog('all') : onNavigate('catalog')}
            className="w-full sm:w-auto bg-black text-white dark:bg-white dark:text-black border border-black dark:border-white px-10 py-4 font-mono text-xs font-bold uppercase tracking-widest hover:opacity-90 transition-opacity cursor-pointer flex items-center justify-center gap-2"
          >
            {t.home.exploreKits}
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => onNavigate('sell')}
            className="w-full sm:w-auto bg-white dark:bg-transparent text-black dark:text-white border border-black dark:border-white/25 px-10 py-4 font-mono text-xs font-bold uppercase tracking-widest hover:bg-neutral-50 dark:hover:bg-white/10 transition-colors cursor-pointer"
          >
            {t.home.sellKit}
          </button>
        </div>
      </header>

      {/* Section: Drum Kits */}
      <section className="max-w-[1440px] mx-auto w-full px-4 animate-slide-up">
        <div className="flex justify-between items-end mb-8 border-b border-neutral-200 dark:border-neutral-800 pb-4">
          <div>
            <h2 className="font-sans text-2xl md:text-3xl font-extrabold text-primary uppercase tracking-tight">
              Drum Kits
            </h2>
            <p className="font-mono text-[10px] text-neutral-400 uppercase tracking-widest mt-1">
              Engineered percussion packs
            </p>
          </div>
          <button
            onClick={() => onFilterCatalog ? onFilterCatalog('drum_kit') : onNavigate('catalog')}
            className="font-mono text-xs uppercase text-neutral-500 hover:text-black dark:hover:text-white hover:underline tracking-wider cursor-pointer"
          >
            {t.home.viewAll}
          </button>
        </div>

        {/* Horizontal Scroll Layout or Clean Empty State */}
        {drumKits.length === 0 ? (
          <div className="py-14 text-center border-2 border-dashed border-neutral-200 dark:border-neutral-800 flex flex-col items-center justify-center gap-3 bg-neutral-50/50 dark:bg-neutral-900/30">
            <Headphones className="w-8 h-8 text-neutral-400" />
            <h3 className="font-sans text-sm font-bold uppercase tracking-tight text-neutral-700 dark:text-neutral-300">
              Nenhum Drum Kit cadastrado
            </h3>
            <p className="font-sans text-xs text-neutral-500 max-w-xs">
              Adicione os sons e kits autorais da sua equipe para exibi-los aqui no catálogo.
            </p>
            <button
              onClick={() => onNavigate('sell')}
              className="mt-1 px-4 py-2 bg-black dark:bg-white text-white dark:text-black font-mono text-[11px] uppercase font-bold tracking-wider cursor-pointer hover:opacity-90"
            >
              + Publicar Sound Kit
            </button>
          </div>
        ) : (
          <div className="flex gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-4">
            {drumKits.map((item, idx) => {
              const isPlaying = playingId === item.id;

              return (
                <article
                  key={item.id}
                  onClick={() => onSelectKit(item.id)}
                  className="min-w-[260px] sm:min-w-[300px] md:min-w-[320px] max-w-[320px] snap-start group cursor-pointer flex flex-col gap-4 border border-transparent hover:border-neutral-200 dark:hover:border-white/15 hover:bg-white dark:hover:bg-white/[0.04] p-3 transition-all duration-300 relative"
                >
                  {/* Cover & Vinyl sleeve block */}
                  <div className="aspect-square bg-neutral-100 dark:bg-neutral-900 relative overflow-hidden border border-neutral-200 dark:border-neutral-800 rounded-xs">
                    {/* Minimalist Vinyl Record that slides out and rotates */}
                    <div
                      className={`absolute top-1/2 -translate-y-1/2 transition-all duration-700 ease-out z-10 ${
                        isPlaying
                          ? 'right-2 scale-100 opacity-100'
                          : 'right-[-25%] group-hover:right-[-6%] scale-95 opacity-80 group-hover:opacity-100'
                      }`}
                    >
                      <VinylRecord
                        size="sm"
                        isPlaying={isPlaying}
                        title={item.title}
                        coverImage={item.coverImage}
                        showTonearm={true}
                        onTogglePlay={(e) => handlePlayDemo(e, item.id)}
                      />
                    </div>

                    {/* Album Cover Jacket (slid open when playing or on hover) */}
                    <div
                      className={`relative z-20 h-full bg-neutral-100 dark:bg-neutral-900 border-r border-black/10 dark:border-white/10 shadow-[6px_0_18px_rgba(0,0,0,0.35)] transition-all duration-500 overflow-hidden ${
                        isPlaying ? 'w-[58%]' : 'w-full group-hover:w-[70%]'
                      }`}
                    >
                      <img
                        src={item.coverImage}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      {idx === 0 && (
                        <div className="absolute top-2.5 left-2.5 bg-black dark:bg-white text-white dark:text-black px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wide z-30">
                          New
                        </div>
                      )}

                      {/* Play/Pause listening button cue */}
                      <button
                        onClick={(e) => handlePlayDemo(e, item.id)}
                        className={`absolute bottom-2.5 left-2.5 z-30 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 shadow-md cursor-pointer ${
                          isPlaying
                            ? 'bg-black text-white dark:bg-white dark:text-black scale-105'
                            : 'bg-black/80 text-white dark:bg-white/90 dark:text-black opacity-90 md:opacity-0 md:group-hover:opacity-100 hover:scale-110'
                        }`}
                        title={isPlaying ? 'Pausar prévia' : 'Ouvir no vinil'}
                      >
                        {isPlaying ? (
                          <Pause className="w-4 h-4 fill-current" />
                        ) : (
                          <Play className="w-4 h-4 translate-x-0.5 fill-current" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="flex justify-between items-start gap-2">
                    <div className="min-w-0">
                      <h3 className="font-sans text-sm font-extrabold text-primary mb-1 group-hover:underline truncate">
                        {item.title}
                      </h3>
                      <p className="font-mono text-[10px] text-neutral-500 uppercase tracking-wide truncate">
                        {item.tags.join(' / ')}
                      </p>
                    </div>
                    <span className="font-mono text-[10px] border border-neutral-200 dark:border-neutral-800 px-2 py-1 text-neutral-600 dark:text-neutral-400 whitespace-nowrap bg-neutral-50 dark:bg-neutral-900">
                      {item.fileCount ? `${item.fileCount} Files` : 'Drum Kit'}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Section: Sample Packs */}
      <section className="max-w-[1440px] mx-auto w-full px-4">
        <div className="flex justify-between items-end mb-8 border-b border-neutral-200 dark:border-neutral-800 pb-4">
          <div>
            <h2 className="font-sans text-2xl md:text-3xl font-extrabold text-primary uppercase tracking-tight">
              Sample Packs
            </h2>
            <p className="font-mono text-[10px] text-neutral-400 uppercase tracking-widest mt-1">
              Melodics, vocal chops & SFX loops
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => onFilterCatalog ? onFilterCatalog('sample_pack') : onNavigate('catalog')}
              className="p-2 border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer text-xs font-mono uppercase"
              title={t.home.viewAll}
            >
              <span>{t.home.viewAll} &rarr;</span>
            </button>
          </div>
        </div>

        {/* Bento grid or Clean Empty State */}
        {samplePacks.length === 0 ? (
          <div className="py-14 text-center border-2 border-dashed border-neutral-200 dark:border-neutral-800 flex flex-col items-center justify-center gap-3 bg-neutral-50/50 dark:bg-neutral-900/30">
            <Volume2 className="w-8 h-8 text-neutral-400" />
            <h3 className="font-sans text-sm font-bold uppercase tracking-tight text-neutral-700 dark:text-neutral-300">
              Nenhum Sample Pack cadastrado
            </h3>
            <p className="font-sans text-xs text-neutral-500 max-w-xs">
              Adicione suas próprias melodias, loops e texturas autorais na plataforma.
            </p>
            <button
              onClick={() => onNavigate('sell')}
              className="mt-1 px-4 py-2 bg-black dark:bg-white text-white dark:text-black font-mono text-[11px] uppercase font-bold tracking-wider cursor-pointer hover:opacity-90"
            >
              + Publicar Sample Pack
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {samplePacks.slice(0, 2).map((item) => {
            const isPlaying = playingId === item.id;
            const progress = playProgress[item.id] || 0;

            return (
              <div
                key={item.id}
                onClick={() => onSelectKit(item.id)}
                className="group border border-neutral-200 dark:border-neutral-800 p-5 hover:border-black dark:hover:border-white/40 transition-all duration-300 cursor-pointer bg-white dark:bg-neutral-900/90 flex flex-col md:flex-row gap-5"
              >
                {/* Cover art bento block with vinyl sleeve */}
                <div className="w-full md:w-2/5 aspect-square bg-neutral-100 dark:bg-neutral-800 overflow-hidden flex-shrink-0 relative border border-neutral-100 dark:border-neutral-800 rounded-xs">
                  <span className="absolute top-2 left-2 z-30 bg-black/85 text-white px-2 py-1 font-mono text-[9px] uppercase font-bold tracking-wider">
                    Sample Pack
                  </span>
                  {/* Sliding Vinyl Record */}
                  <div
                    className={`absolute top-1/2 -translate-y-1/2 transition-all duration-700 ease-out z-10 ${
                      isPlaying
                        ? 'right-2 scale-100 opacity-100'
                        : 'right-[-25%] group-hover:right-[-6%] scale-95 opacity-80 group-hover:opacity-100'
                    }`}
                  >
                    <VinylRecord
                      size="sm"
                      isPlaying={isPlaying}
                      title={item.title}
                      coverImage={item.coverImage}
                      showTonearm={true}
                      onTogglePlay={(e) => handlePlayDemo(e, item.id)}
                    />
                  </div>

                  {/* Album Cover */}
                  <div
                    className={`relative z-20 h-full bg-neutral-100 dark:bg-neutral-800 border-r border-black/10 dark:border-white/10 shadow-[6px_0_18px_rgba(0,0,0,0.35)] transition-all duration-500 overflow-hidden ${
                      isPlaying ? 'w-[58%]' : 'w-full group-hover:w-[70%]'
                    }`}
                  >
                    {item.coverImage ? (
                      <img
                        alt={item.title}
                        src={item.coverImage}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center font-mono text-[9px] uppercase text-neutral-400">
                        No cover
                      </div>
                    )}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 dark:group-hover:bg-white/5 transition-colors" />
                  </div>
                </div>

                <div className="flex flex-col justify-between flex-1 py-1 min-w-0">
                  <div>
                    <h3 className="font-sans text-base font-extrabold text-primary mb-1 group-hover:underline">
                      {item.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-1.5 mb-2">
                      <span className="font-mono text-[9px] text-neutral-400 capitalize tracking-wide leading-none truncate max-w-[180px]">
                        By {item.creator.toLowerCase()}
                      </span>
                      {item.fileCount && (
                        <span className="px-2 py-0.5 border border-neutral-200 dark:border-neutral-800 font-mono text-[9px] text-neutral-500 dark:text-neutral-400 uppercase">
                          {item.fileCount} Samples
                        </span>
                      )}
                      {item.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 border border-neutral-200 dark:border-neutral-800 font-mono text-[9px] text-neutral-500 dark:text-neutral-400 uppercase"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <p className="font-sans text-xs text-neutral-500 dark:text-neutral-400 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 mt-6">
                    {/* Play demo button */}
                    {(item.audioDemo?.url || item.audioDemoUrl) ? (
                      <button
                        onClick={(e) => handlePlayDemo(e, item.id)}
                        className="w-10 h-10 rounded-full border border-black dark:border-white/40 text-black dark:text-white flex items-center justify-center hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all cursor-pointer shadow-sm flex-shrink-0 focus:outline-none"
                      >
                        {isPlaying ? (
                          <Pause className="w-4 h-4 text-current filled" />
                        ) : (
                          <Play className="w-4 h-4 translate-x-0.5 text-current" />
                        )}
                      </button>
                    ) : (
                      <span className="font-mono text-[9px] uppercase text-neutral-400 border border-neutral-200 dark:border-neutral-800 px-2 py-2 whitespace-nowrap">
                        No Preview
                      </span>
                    )}

                    {/* High-Fidelity Waveform Visualizer */}
                    {(item.audioDemo?.url || item.audioDemoUrl) && (
                      <div
                        onClick={(e) => e.stopPropagation()}
                        className="flex-1 h-7 flex items-center overflow-hidden px-1 bg-neutral-100/50 dark:bg-neutral-800/40 rounded border border-neutral-200/60 dark:border-neutral-700/60"
                      >
                        <Waveform
                          data={item.audioDemo?.waveformData}
                          progress={(playProgress[item.id] || 0) / 100}
                          isPlaying={isPlaying}
                          onSeek={(pct) => {
                            if (playingId !== item.id) {
                              setPlayingId(item.id);
                              audioPlayer.playKit(item);
                            }
                            audioPlayer.seekPercent(pct);
                          }}
                          height={24}
                          barWidth={2.5}
                          barGap={1.5}
                          barsCount={44}
                          showTimeHover={false}
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        )}
      </section>

      {/* Section: Serum Banks (Preset List matching graphic wireframe) */}
      <section className="max-w-[1440px] mx-auto w-full px-4 mb-8">
        <div className="flex justify-between items-end mb-8 border-b border-neutral-200 dark:border-neutral-800 pb-4">
          <div>
            <h2 className="font-sans text-2xl md:text-3xl font-extrabold text-primary uppercase tracking-tight">
              Preset Banks
            </h2>
            <p className="font-mono text-[10px] text-neutral-400 uppercase tracking-widest mt-1">
              Wavetables and presets for modern synthesizers
            </p>
          </div>
          <button
            onClick={() => onFilterCatalog ? onFilterCatalog('preset_bank') : onNavigate('catalog')}
            className="font-mono text-xs uppercase text-neutral-500 hover:text-black dark:hover:text-white hover:underline tracking-wider cursor-pointer"
          >
            {t.home.viewAll}
          </button>
        </div>

        {/* Dynamic User Preset Banks or Call To Action */}
        {kits.filter((k) => k.category === 'preset_bank').length === 0 ? (
          <div className="py-14 text-center border-2 border-dashed border-neutral-200 dark:border-neutral-800 flex flex-col items-center justify-center gap-3 bg-neutral-50/50 dark:bg-neutral-900/30">
            <span className="font-mono text-xs uppercase tracking-widest text-neutral-400 font-bold">FXP / NKS / WAVETABLES</span>
            <h3 className="font-sans text-sm font-bold uppercase tracking-tight text-neutral-700 dark:text-neutral-300">
              Nenhum Preset Bank cadastrado
            </h3>
            <p className="font-sans text-xs text-neutral-500 max-w-xs">
              Disponibilize seus próprios presets de Serum, Vital ou sintetizadores autorais.
            </p>
            <button
              onClick={() => onNavigate('sell')}
              className="mt-1 px-4 py-2 bg-black dark:bg-white text-white dark:text-black font-mono text-[11px] uppercase font-bold tracking-wider cursor-pointer hover:opacity-90"
            >
              + Publicar Presets
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 border-t border-l border-neutral-200 dark:border-neutral-800">
            {kits
              .filter((k) => k.category === 'preset_bank')
              .slice(0, 3)
              .map((item, idx) => (
                <div
                  key={item.id}
                  onClick={() => onSelectKit(item.id)}
                  className="border-b border-r border-neutral-200 dark:border-neutral-800 p-6 hover:bg-neutral-50 dark:hover:bg-neutral-900/60 transition-colors group cursor-pointer flex flex-col justify-between min-h-[220px]"
                >
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <span className="font-mono text-lg text-neutral-500 group-hover:text-black dark:group-hover:text-white transition-colors">
                        0{idx + 1}
                      </span>
                      <span className="font-mono text-[10px] text-neutral-400 uppercase">
                        {item.fileCount ? `${item.fileCount} Presets` : 'Serum Bank'}
                      </span>
                    </div>
                    <h3 className="font-sans text-sm font-extrabold text-primary mb-1 group-hover:underline truncate">
                      {item.title}
                    </h3>
                    <p className="font-mono text-[10px] text-neutral-500 uppercase truncate">
                      {item.tags[0] || 'Synthesizer'}
                    </p>
                  </div>
                  <div className="mt-6">
                    <span className="font-mono text-[9px] border border-black dark:border-white/20 px-2.5 py-1 uppercase tracking-wider bg-white dark:bg-neutral-800 text-black dark:text-white font-bold inline-block hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors">
                      Details
                    </span>
                  </div>
                </div>
              ))}

            {/* Catalyst block */}
            <div
              onClick={() => onNavigate('sell')}
              className="border-b border-r border-neutral-200 dark:border-neutral-800 p-6 bg-black dark:bg-white/10 text-white dark:border-white/10 group cursor-pointer flex flex-col justify-center items-center text-center min-h-[220px] hover:bg-neutral-900 dark:hover:bg-white/15 transition-colors"
            >
              <Plus className="w-8 h-8 mb-3 animate-pulse" />
              <span className="font-mono text-xs uppercase tracking-widest font-extrabold">
                + Novo Kit
              </span>
              <span className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest mt-1">
                Publicar novos presets autorais
              </span>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
