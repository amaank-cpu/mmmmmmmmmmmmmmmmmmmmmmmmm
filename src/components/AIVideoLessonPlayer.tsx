import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Captions,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AIVideoLesson } from '../types/curriculum';

interface AIVideoLessonPlayerProps {
  lesson: AIVideoLesson | null;
  isGenerating: boolean;
  error: string | null;
  subjectTitle: string;
  chapterLabel: string;
  onGenerate: () => void;
}

export function AIVideoLessonPlayer({
  lesson,
  isGenerating,
  error,
  subjectTitle,
  chapterLabel,
  onGenerate,
}: AIVideoLessonPlayerProps) {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showCaptions, setShowCaptions] = useState(true);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [sceneProgress, setSceneProgress] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fallbackTimerRef = useRef<number | null>(null);

  const scenes = lesson?.scenes ?? [];
  const currentScene = scenes[sceneIndex] ?? null;

  // Reset to scene 0 whenever a new lesson arrives
  useEffect(() => {
    setSceneIndex(0);
    setSceneProgress(0);
    if (lesson && lesson.scenes.length > 0 && !lesson.isPreGenerated) {
      setIsPlaying(true);
    } else {
      setIsPlaying(false);
    }
  }, [lesson]);

  // Helper to stop any active browser speech synthesis cleanly
  const stopBrowserSpeech = () => {
    try {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    } catch {
      // Ignore speech synthesis errors on restricted browsers
    }
  };

  // Synchronized audio or timed fallback playback per scene
  useEffect(() => {
    if (fallbackTimerRef.current) {
      window.clearInterval(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }

    const audio = audioRef.current;
    if (!currentScene) {
      stopBrowserSpeech();
      return;
    }

    if (currentScene.audioDataUrl && audio) {
      stopBrowserSpeech();
      audio.src = currentScene.audioDataUrl;
      audio.muted = isMuted;
      audio.playbackRate = playbackRate;

      const handleTimeUpdate = () => {
        if (audio.duration > 0) {
          setSceneProgress((audio.currentTime / audio.duration) * 100);
        }
      };

      const handleEnded = () => {
        setSceneProgress(100);
        if (sceneIndex < scenes.length - 1) {
          setSceneIndex((prev) => prev + 1);
          setSceneProgress(0);
        } else {
          setIsPlaying(false);
        }
      };

      audio.addEventListener('timeupdate', handleTimeUpdate);
      audio.addEventListener('ended', handleEnded);

      if (isPlaying) {
        audio.play().catch(() => {
          // Autoplay blocked by browser policy; keep user controls ready
          setIsPlaying(false);
        });
      } else {
        audio.pause();
      }

      return () => {
        audio.removeEventListener('timeupdate', handleTimeUpdate);
        audio.removeEventListener('ended', handleEnded);
      };
    }

    // Pre-generated or non-TTS scene: use timed progression + optional Web Speech voiceover
    if (isPlaying) {
      stopBrowserSpeech();
      if (
        !isMuted &&
        typeof window !== 'undefined' &&
        'speechSynthesis' in window
      ) {
        try {
          const utterance = new SpeechSynthesisUtterance(currentScene.narration);
          const hasDevanagari = /[\u0900-\u097F]/.test(currentScene.narration);
          if (hasDevanagari) {
            utterance.lang = lesson?.subjectTitle
              .toLowerCase()
              .includes('marathi')
              ? 'mr-IN'
              : 'hi-IN';
          } else {
            utterance.lang = 'en-IN';
          }
          utterance.rate = playbackRate;
          window.speechSynthesis.speak(utterance);
        } catch {
          // Proceed silently with timed visual captions if speech fails
        }
      }

      const words = currentScene.narration.trim().split(/\s+/).length;
      const baseMs = Math.max(10000, Math.min(18000, words * 360));
      const durationMs = Math.round(baseMs / playbackRate);
      const start = Date.now() - (sceneProgress / 100) * durationMs;

      fallbackTimerRef.current = window.setInterval(() => {
        const elapsed = Date.now() - start;
        const pct = Math.min(100, (elapsed / durationMs) * 100);
        setSceneProgress(pct);
        if (pct >= 100) {
          if (sceneIndex < scenes.length - 1) {
            setSceneIndex((prev) => prev + 1);
            setSceneProgress(0);
          } else {
            setIsPlaying(false);
          }
        }
      }, 100);
    } else {
      stopBrowserSpeech();
    }

    return () => {
      stopBrowserSpeech();
      if (fallbackTimerRef.current) {
        window.clearInterval(fallbackTimerRef.current);
        fallbackTimerRef.current = null;
      }
    };
  }, [
    currentScene,
    isPlaying,
    isMuted,
    playbackRate,
    sceneIndex,
    scenes.length,
    lesson?.subjectTitle,
  ]);

  // Keep mute and speed synced live without resetting src
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
      audioRef.current.playbackRate = playbackRate;
    }
    if (isMuted) {
      stopBrowserSpeech();
    }
  }, [isMuted, playbackRate]);

  const togglePlayPause = () => {
    if (!currentScene) return;
    if (!isPlaying && sceneIndex === scenes.length - 1 && sceneProgress >= 99) {
      setSceneIndex(0);
      setSceneProgress(0);
    }
    setIsPlaying((prev) => !prev);
  };

  const selectScene = (idx: number) => {
    setSceneIndex(idx);
    setSceneProgress(0);
    setIsPlaying(true);
  };

  if (isGenerating) {
    return (
      <div className="aspect-video w-full rounded-xl bg-slate-900 border border-slate-800 flex flex-col items-center justify-center p-6 text-center text-white">
        <Loader2 className="w-8 h-8 text-blue-400 animate-spin mb-3" />
        <p className="font-display text-lg font-semibold">
          Generating AI Explanation Video
        </p>
        <p className="text-xs text-slate-300 mt-1.5 max-w-md">
          Building animated teaching slides, diagrams, and teacher voice narration for {subjectTitle} ({chapterLabel})...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="aspect-video w-full rounded-xl bg-slate-900 border border-slate-800 flex flex-col items-center justify-center p-6 text-center text-white">
        <AlertCircle className="w-8 h-8 text-amber-400 mb-3" />
        <p className="font-semibold text-base">Unable to Generate AI Video</p>
        <p className="text-xs text-slate-300 mt-1.5 max-w-md">{error}</p>
        <button
          type="button"
          onClick={onGenerate}
          className="mt-4 inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Retry AI Video Generation
        </button>
      </div>
    );
  }

  if (!lesson || !currentScene) {
    return (
      <div className="aspect-video w-full rounded-xl bg-slate-900 border border-slate-800 flex flex-col items-center justify-center p-6 text-center text-white">
        <p className="text-xs font-medium text-blue-400 mb-1.5">
          AI Video Lesson Studio · {subjectTitle}
        </p>
        <h4 className="font-display text-xl sm:text-2xl font-bold max-w-lg [text-wrap:balance]">
          Watch an AI-Narrated Explanation Video for {chapterLabel}
        </h4>
        <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-md leading-relaxed">
          Creates a 4-scene animated chalkboard lesson with visual flow diagrams, key formulas, subtitles, and spoken teacher narration.
        </p>
        <button
          type="button"
          onClick={onGenerate}
          className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors cursor-pointer"
        >
          <Play className="w-4 h-4 fill-white" />
          Generate & Play AI Video
        </button>
      </div>
    );
  }

  const totalProgress =
    ((sceneIndex + sceneProgress / 100) / scenes.length) * 100;

  return (
    <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950 text-white">
      <audio ref={audioRef} className="hidden" />

      {/* 16:9 Animated Chalkboard Video Stage */}
      <div className="relative aspect-video w-full bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-5 sm:p-8 flex flex-col justify-between overflow-hidden">
        {/* Top Video Header Overlay */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] sm:text-xs font-medium text-blue-400 tabular-nums">
              Scene {String(sceneIndex + 1).padStart(2, '0')} of{' '}
              {String(scenes.length).padStart(2, '0')} · {lesson.subjectTitle} ·{' '}
              {lesson.isPreGenerated ? 'Pre-generated AI Lesson' : 'Gemini AI Video'}
            </p>
            <h4 className="font-display text-lg sm:text-2xl font-bold text-white mt-0.5 leading-snug">
              {currentScene.title}
            </h4>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {!isPlaying && (
              <button
                type="button"
                onClick={togglePlayPause}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-md cursor-pointer"
              >
                <Play className="w-3 h-3 fill-white" />
                Play Lesson
              </button>
            )}
            <button
              type="button"
              onClick={onGenerate}
              className="px-2.5 py-1.5 text-[11px] font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-md cursor-pointer"
            >
              Regenerate with AI
            </button>
          </div>
        </div>

        {/* Animated Visual Diagram + Key Points Stage */}
        <div className="my-auto py-3 grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-center">
          {/* Diagram Flow / Comparison Visual */}
          <div className="md:col-span-6 space-y-2.5">
            <div className="grid grid-cols-1 gap-2">
              {currentScene.diagramNodes.map((node, idx) => {
                const isRevealed =
                  sceneProgress >= idx * 18 || !isPlaying;
                return (
                  <div
                    key={`${sceneIndex}-node-${idx}`}
                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg border border-slate-700/80 bg-slate-800/70 transition-all duration-300 ${
                      isRevealed
                        ? 'opacity-100 translate-y-0'
                        : 'opacity-40 translate-y-1'
                    }`}
                  >
                    <span className="font-mono text-xs font-semibold text-blue-400 tabular-nums shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-slate-100 leading-snug">
                      {node}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Highlight Formula + Teaching Bullets */}
          <div className="md:col-span-6 space-y-3">
            {currentScene.highlightFormula && (
              <div className="rounded-lg border border-blue-500/40 bg-blue-950/50 px-4 py-3">
                <p className="text-[10px] font-semibold text-blue-300 mb-1">
                  Key Takeaway / Formula
                </p>
                <p className="font-mono text-xs sm:text-sm font-semibold text-white leading-relaxed">
                  {currentScene.highlightFormula}
                </p>
              </div>
            )}

            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-200 list-disc pl-4 leading-relaxed">
              {currentScene.bulletPoints.map((bp, idx) => (
                <li key={`${sceneIndex}-bp-${idx}`}>{bp}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Synchronized Subtitles Overlay */}
        {showCaptions && (
          <div className="bg-black/75 border border-slate-800 rounded-lg px-4 py-2 text-center max-w-3xl mx-auto">
            <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">
              {currentScene.narration}
            </p>
          </div>
        )}
      </div>

      {/* Video Progress Bar & Player Controls */}
      <div className="bg-slate-900 border-t border-slate-800 px-4 py-3 space-y-2.5">
        {/* Interactive Scene Timeline */}
        <div className="flex items-center gap-1.5">
          {scenes.map((sc, idx) => {
            const active = idx === sceneIndex;
            const passed = idx < sceneIndex;
            const barWidth = passed ? 100 : active ? sceneProgress : 0;
            return (
              <button
                key={sc.sceneNumber}
                type="button"
                aria-label={`Jump to Scene ${idx + 1}: ${sc.title}`}
                onClick={() => selectScene(idx)}
                className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden cursor-pointer group"
              >
                <div
                  className="h-full bg-blue-500 group-hover:bg-blue-400 transition-all duration-150"
                  style={{ width: `${barWidth}%` }}
                />
              </button>
            );
          })}
        </div>

        {/* Controls Row */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={togglePlayPause}
              aria-label={isPlaying ? 'Pause AI video' : 'Play AI video'}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-blue-600 hover:bg-blue-700 text-white cursor-pointer"
            >
              {isPlaying ? (
                <Pause className="w-4 h-4" />
              ) : (
                <Play className="w-4 h-4 ml-0.5" />
              )}
            </button>

            <button
              type="button"
              disabled={sceneIndex === 0}
              onClick={() => selectScene(Math.max(0, sceneIndex - 1))}
              aria-label="Previous scene"
              className="p-2 rounded-lg text-slate-300 hover:bg-slate-800 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              disabled={sceneIndex >= scenes.length - 1}
              onClick={() =>
                selectScene(Math.min(scenes.length - 1, sceneIndex + 1))
              }
              aria-label="Next scene"
              className="p-2 rounded-lg text-slate-300 hover:bg-slate-800 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <span className="font-mono text-xs text-slate-400 tabular-nums ml-1">
              {Math.round(totalProgress)}%
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setPlaybackRate((prev) =>
                  prev === 1 ? 1.25 : prev === 1.25 ? 0.85 : 1
                )
              }
              className="px-2.5 py-1.5 font-mono text-xs text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-md cursor-pointer tabular-nums"
            >
              {playbackRate}x
            </button>

            <button
              type="button"
              aria-label={showCaptions ? 'Hide captions' : 'Show captions'}
              onClick={() => setShowCaptions((prev) => !prev)}
              className={`p-2 rounded-lg cursor-pointer ${
                showCaptions
                  ? 'bg-slate-800 text-blue-400'
                  : 'text-slate-400 hover:bg-slate-800'
              }`}
            >
              <Captions className="w-4 h-4" />
            </button>

            <button
              type="button"
              aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
              onClick={() => setIsMuted((prev) => !prev)}
              className="p-2 rounded-lg text-slate-300 hover:bg-slate-800 cursor-pointer"
            >
              {isMuted ? (
                <VolumeX className="w-4 h-4 text-amber-400" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
