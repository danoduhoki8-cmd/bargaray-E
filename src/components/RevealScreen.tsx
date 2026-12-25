import React, { useEffect } from "react";
import {
  RefreshCw,
  Home,
  ShieldCheck,
  ShieldAlert,
  Trophy,
} from "lucide-react";
import { Player } from "../types";
import { soundManager } from "../soundEffects";
import { motion } from "motion/react";

interface RevealScreenProps {
  votedPlayer: Player;
  players: Player[];
  secretWord: string;
  hint: string;
  impostorHint?: string;
  onPlayAgain: () => void;
  onBackToSetup: () => void;
}

export default function RevealScreen({
  votedPlayer,
  players,
  secretWord,
  hint,
  impostorHint,
  onPlayAgain,
  onBackToSetup,
}: RevealScreenProps) {
  const isImpostorCaught = votedPlayer.role === "impostor";

  useEffect(() => {
    if (isImpostorCaught) {
      soundManager.playWin();
    } else {
      soundManager.playLose();
    }
  }, [isImpostorCaught]);

  return (
    <div
      className="w-full max-w-lg mx-auto space-y-5"
      id="reveal-screen-container"
    >
      {/* Result Hero Card */}
      <div
        className={`bg-white dark:bg-[#141821] border p-7 rounded-3xl text-center space-y-5 ${
          isImpostorCaught
            ? "border-emerald-500/40"
            : "border-rose-500/40"
        }`}
        id="result-status-card"
      >
        <div className="flex justify-center">
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 280, damping: 20 }}
            className={`w-20 h-20 rounded-2xl flex items-center justify-center ${
              isImpostorCaught
                ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                : "bg-rose-500/15 text-rose-600 dark:text-rose-400"
            }`}
          >
            {isImpostorCaught ? (
              <Trophy className="w-10 h-10" />
            ) : (
              <ShieldAlert className="w-10 h-10" />
            )}
          </motion.div>
        </div>

        <div className="space-y-2">
          <h2
            className={`text-3xl font-extrabold tracking-tight ${
              isImpostorCaught
                ? "text-emerald-600 dark:text-emerald-400"
                : "text-rose-600 dark:text-rose-400"
            }`}
          >
            {isImpostorCaught ? "بێگونەهان سەرکەفتن ئینا!" : "ئیمپۆستەر سەرکەفت!"}
          </h2>
          <p className="text-stone-600 dark:text-stone-400 text-sm leading-relaxed max-w-sm mx-auto">
            {isImpostorCaught ? (
              <>
                هەوە ئیمپۆستەر{" "}
                <strong className="text-stone-900 dark:text-white">
                  {votedPlayer.name}
                </strong>{" "}
                ئاشکەرا کر.
              </>
            ) : (
              <>
                <strong className="text-stone-900 dark:text-white">
                  {votedPlayer.name}
                </strong>{" "}
                بێگونەهـ بوو! ئیمپۆستەر د ڤێ گەڕێ دا ڕزگار بوو.
              </>
            )}
          </p>
        </div>
      </div>

      {/* Secret Word Card */}
      <div
        className="bg-[#0F131A] text-white border border-[#232936] p-6 rounded-3xl text-center space-y-3"
        id="word-disclosure-card"
      >
        <p className="text-xs font-bold text-amber-400">پەیڤا نهێنی</p>
        <h3
          className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight"
          id="reveal-final-secret-word"
        >
          {secretWord}
        </h3>
        <p className="text-stone-300 text-sm leading-relaxed">{hint}</p>
        {impostorHint && (
          <p className="text-amber-300/90 text-xs pt-3 border-t border-white/10">
            زانیارییا ئیمپۆستەری: {impostorHint}
          </p>
        )}
      </div>

      {/* Players Roles Breakdown (clean hairline list, zero nested box clutter) */}
      <div
        className="bg-white dark:bg-[#141821] border border-[#E6E2D9] dark:border-[#232936] px-6 py-5 rounded-3xl space-y-3"
        id="roles-breakdown-card"
      >
        <h3 className="text-sm font-extrabold text-stone-900 dark:text-white">
          ناسنامەیا یاریزانان
        </h3>
        <ul
          className="divide-y divide-[#E6E2D9] dark:divide-[#232936] max-h-[240px] overflow-y-auto custom-scroll"
          id="roles-breakdown-list"
        >
          {players.map((player) => {
            const isImpostor = player.role === "impostor";
            const wasVoted = player.id === votedPlayer.id;

            return (
              <li
                key={player.id}
                className="flex items-center justify-between py-3 gap-3"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="font-bold text-sm text-stone-900 dark:text-stone-100 truncate">
                    {player.name}
                  </span>
                  {wasVoted && (
                    <span className="text-[11px] font-semibold text-stone-500 dark:text-stone-400 shrink-0">
                      · هاتیە دەرخستن
                    </span>
                  )}
                </div>

                {isImpostor ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600 dark:text-rose-400 shrink-0">
                    <ShieldAlert className="w-3.5 h-3.5" />
                    ئیمپۆستەر
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 shrink-0">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    بێگونەهـ
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      {/* Actions */}
      <div className="flex gap-3" id="reveal-action-buttons">
        <button
          type="button"
          id="btn-play-again"
          onClick={onPlayAgain}
          className="flex-1 min-h-[54px] bg-rose-600 hover:bg-rose-500 text-white font-extrabold rounded-2xl transition-colors text-sm sm:text-base flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shadow-lg shadow-rose-600/20"
        >
          <RefreshCw className="w-4 h-4 shrink-0" />
          <span>دووبارە یاری بکە</span>
        </button>
        <button
          type="button"
          id="btn-back-to-home"
          onClick={onBackToSetup}
          className="min-h-[54px] px-5 bg-white dark:bg-[#141821] hover:bg-stone-100 dark:hover:bg-[#1B202C] text-stone-800 dark:text-stone-100 font-bold rounded-2xl border border-[#E6E2D9] dark:border-[#232936] transition-colors text-sm flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
        >
          <Home className="w-4 h-4 shrink-0" />
          <span>رێکخستن</span>
        </button>
      </div>
    </div>
  );
}
