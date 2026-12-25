import React, { useState } from "react";
import {
  Eye,
  EyeOff,
  ShieldCheck,
  ShieldAlert,
  ChevronRight,
  Smartphone,
} from "lucide-react";
import { Difficulty, Player } from "../types";
import { soundManager } from "../soundEffects";
import { motion, AnimatePresence } from "motion/react";
import { BrandLogo } from "./BrandLogo";

interface HandingScreenProps {
  players: Player[];
  secretWord: string;
  hint: string;
  impostorHint?: string;
  difficulty: Difficulty;
  onComplete: () => void;
  onBack: () => void;
}

export default function HandingScreen({
  players,
  secretWord,
  hint,
  impostorHint,
  difficulty,
  onComplete,
  onBack,
}: HandingScreenProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showRole, setShowRole] = useState(false);

  const activePlayer = players[currentIndex];
  const isImpostor = activePlayer.role === "impostor";
  const isExtreme = difficulty === "extreme";
  const effectiveHint = isImpostor
    ? isExtreme
      ? ""
      : impostorHint || hint
    : hint;
  const isLastPlayer = currentIndex === players.length - 1;

  const handleRevealClick = () => {
    soundManager.playReveal(isImpostor);
    setShowRole(true);
  };

  const handleHideClick = () => {
    soundManager.playTurn();
    setShowRole(false);

    if (!isLastPlayer) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="w-full max-w-md mx-auto" id="handing-screen-container">
      {/* Top Row: Back & Progress Metadata */}
      <div className="flex items-center justify-between mb-4">
        <button
          type="button"
          id="btn-back-to-setup"
          onClick={onBack}
          className="min-h-[40px] px-2 -mr-2 inline-flex items-center gap-1 text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
        >
          <ChevronRight className="w-4 h-4 shrink-0" />
          <span>زڤڕین</span>
        </button>
        <span className="text-xs font-semibold text-stone-500 dark:text-stone-400 tabular-nums">
          یاریزان {currentIndex + 1} ژ {players.length}
        </span>
      </div>

      {/* Segmented Progress Bar */}
      <div
        className="w-full flex gap-1.5 mb-6"
        id="handing-progress-bar"
        aria-label={`پێشکەفتن ${currentIndex + 1} ژ ${players.length}`}
      >
        {players.map((_, i) => {
          const isViewed = i < currentIndex;
          const isActive = i === currentIndex;
          return (
            <div
              key={i}
              className={`flex-1 h-1.5 rounded-full transition-colors duration-300 ${
                isViewed
                  ? "bg-emerald-500"
                  : isActive
                  ? "bg-amber-500"
                  : "bg-[#E6E2D9] dark:bg-[#232936]"
              }`}
            />
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {!showRole ? (
          /* PASS PHONE CARD */
          <motion.div
            key={`pass-${currentIndex}`}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="bg-white dark:bg-[#141821] border border-[#E6E2D9] dark:border-[#232936] p-7 sm:p-8 rounded-3xl text-center space-y-7"
            id="pass-phone-card"
          >
            <div className="flex flex-col items-center gap-4">
              <div className="relative" id="pass-icon-container">
                <BrandLogo
                  size={68}
                  className="ring-1 ring-amber-500/30 shadow-lg"
                />
              </div>
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-amber-600 dark:text-amber-400">
                  مۆبایلێ بدە دەستێ
                </p>
                <h2 className="text-4xl font-extrabold text-stone-900 dark:text-white tracking-tight">
                  {activePlayer.name}
                </h2>
              </div>
            </div>

            <div className="py-4 border-y border-[#E6E2D9] dark:border-[#232936] flex items-center justify-center gap-2.5 text-stone-500 dark:text-stone-400 text-xs sm:text-sm leading-relaxed">
              <Smartphone className="w-4 h-4 shrink-0 text-amber-500" />
              <span>ب تەنێ تەلەفۆنێ ببینە دا کەس رۆلێ تە نەزانیت</span>
            </div>

            <button
              type="button"
              id="btn-reveal-role"
              onClick={handleRevealClick}
              className="w-full min-h-[54px] bg-stone-900 dark:bg-amber-500 hover:bg-stone-800 dark:hover:bg-amber-400 active:scale-[0.99] text-white dark:text-stone-950 font-extrabold rounded-2xl transition-all text-base flex items-center justify-center gap-2 cursor-pointer"
            >
              <Eye className="w-5 h-5 shrink-0" />
              <span>رۆل و پەیڤا من نیشا بدە</span>
            </button>
          </motion.div>
        ) : (
          /* REVEAL DOSSIER CARD */
          <motion.div
            key={`reveal-${currentIndex}`}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className={`bg-white dark:bg-[#141821] border p-7 sm:p-8 rounded-3xl text-center space-y-6 ${
              isImpostor
                ? "border-rose-500/40 dark:border-rose-500/40"
                : "border-emerald-500/40 dark:border-emerald-500/40"
            }`}
            id="reveal-role-card"
          >
            {/* Role Identity */}
            <div className="space-y-1.5">
              <div
                className={`inline-flex items-center justify-center gap-2 font-extrabold text-xl ${
                  isImpostor
                    ? "text-rose-600 dark:text-rose-400"
                    : "text-emerald-600 dark:text-emerald-400"
                }`}
              >
                {isImpostor ? (
                  <>
                    <ShieldAlert className="w-6 h-6 shrink-0" />
                    <span>تۆ ئیمپۆستەری</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-6 h-6 shrink-0" />
                    <span>تۆ بێگونەهی</span>
                  </>
                )}
              </div>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                {activePlayer.name} · نهێنییا خوە ڤەشێرە
              </p>
            </div>

            {/* Secret Word Display */}
            <div
              className={`py-7 px-4 rounded-2xl ${
                isImpostor
                  ? "bg-rose-500/8 dark:bg-rose-500/12"
                  : "bg-emerald-500/8 dark:bg-emerald-500/12"
              }`}
            >
              <div className="text-xs font-semibold text-stone-500 dark:text-stone-400 mb-1.5">
                پەیڤا نهێنی
              </div>
              <div
                className={`text-4xl font-extrabold tracking-tight ${
                  isImpostor
                    ? "text-rose-600 dark:text-rose-400"
                    : "text-emerald-700 dark:text-emerald-300"
                }`}
                id="reveal-secret-word"
              >
                {isImpostor ? "؟؟؟" : secretWord}
              </div>
            </div>

            {/* Hint Display (unboxed clean section separated by hairline) */}
            <div className="pt-4 border-t border-[#E6E2D9] dark:border-[#232936] space-y-2 text-center">
              <div className="text-xs font-semibold text-stone-500 dark:text-stone-400 flex items-center justify-center gap-2">
                <span>زانیارییا کورت</span>
                <span aria-hidden="true">·</span>
                <span>
                  {isImpostor
                    ? isExtreme
                      ? "بێ زانیاری (گەلەک ب زەحمەت)"
                      : "گشتی و ب زەحمەت"
                    : "ئاماژەیا بێگونەهان"}
                </span>
              </div>
              {isImpostor && isExtreme ? (
                <p
                  className="text-rose-600 dark:text-rose-400 text-base font-extrabold leading-relaxed"
                  id="reveal-hint"
                >
                  چ زانیاری نینن! تەنێ ژ قسێن هەڤالان تێبگەهە.
                </p>
              ) : (
                <p
                  className="text-stone-900 dark:text-stone-100 text-base font-bold leading-relaxed"
                  id="reveal-hint"
                >
                  {effectiveHint}
                </p>
              )}
              {isImpostor && !isExtreme && (
                <p className="text-xs text-amber-700 dark:text-amber-400 pt-1">
                  ب زیرەکی ژ قسێن هەڤالان پەیڤێ بدۆزە و خوە کەشف نەکە
                </p>
              )}
            </div>

            <button
              type="button"
              id="btn-hide-role"
              onClick={handleHideClick}
              className={`w-full min-h-[54px] text-white font-extrabold rounded-2xl active:scale-[0.99] transition-all text-base flex items-center justify-center gap-2 cursor-pointer ${
                isImpostor
                  ? "bg-rose-600 hover:bg-rose-500"
                  : "bg-emerald-600 hover:bg-emerald-500"
              }`}
            >
              <EyeOff className="w-5 h-5 shrink-0" />
              <span>
                {isLastPlayer ? "ڤەشێرە و دەستپێکرنا گۆتوبێژێ" : "من فێم کر (ڤەشێرە)"}
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
