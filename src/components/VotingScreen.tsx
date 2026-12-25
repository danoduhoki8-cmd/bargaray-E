import React, { useState } from "react";
import { Vote, Check, X, AlertTriangle } from "lucide-react";
import { Player } from "../types";
import { soundManager } from "../soundEffects";
import { motion, AnimatePresence } from "motion/react";

interface VotingScreenProps {
  players: Player[];
  onVotePlayer: (player: Player) => void;
}

export default function VotingScreen({
  players,
  onVotePlayer,
}: VotingScreenProps) {
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);

  const handlePlayerClick = (player: Player) => {
    soundManager.playClick();
    setSelectedPlayer(player);
  };

  const handleConfirmVote = () => {
    if (!selectedPlayer) return;
    onVotePlayer(selectedPlayer);
  };

  const handleCancelVote = () => {
    soundManager.playClick();
    setSelectedPlayer(null);
  };

  return (
    <div
      className="w-full max-w-2xl mx-auto space-y-6"
      id="voting-screen-container"
    >
      {/* Header */}
      <div className="text-center space-y-2" id="voting-instructions-card">
        <div className="inline-flex items-center gap-2 text-rose-600 dark:text-rose-400 text-xs font-bold">
          <Vote className="w-4 h-4" />
          <span>قۆناغا دەنگدانێ</span>
        </div>
        <h2 className="text-3xl font-extrabold text-stone-900 dark:text-white tracking-tight">
          کییە ئیمپۆستەر؟
        </h2>
        <p className="text-stone-500 dark:text-stone-400 text-sm max-w-md mx-auto leading-relaxed">
          پێکڤە بڕیارێ بدەن و ل سەر ناڤێ وی یاریزانی کلیک بکەن یێ هوین گومانێ
          لێ دکەن.
        </p>
      </div>

      {/* Players Voting Grid */}
      <div
        className="grid grid-cols-2 sm:grid-cols-3 gap-3"
        id="players-vote-grid"
      >
        {players.map((player) => {
          const isChosen = selectedPlayer?.id === player.id;
          const initial = player.name.trim().charAt(0) || "؟";

          return (
            <button
              type="button"
              key={player.id}
              id={`vote-player-btn-${player.id}`}
              onClick={() => handlePlayerClick(player)}
              className={`min-h-[112px] p-4 rounded-2xl border text-center transition-all flex flex-col items-center justify-center gap-2.5 cursor-pointer active:scale-[0.98] ${
                isChosen
                  ? "bg-rose-600 border-rose-500 text-white shadow-lg shadow-rose-600/20"
                  : "bg-white dark:bg-[#141821] border-[#E6E2D9] dark:border-[#232936] text-stone-900 dark:text-stone-100 hover:border-amber-500/60"
              }`}
            >
              <div
                className={`w-11 h-11 rounded-full flex items-center justify-center font-extrabold text-base ${
                  isChosen
                    ? "bg-white/20 text-white"
                    : "bg-[#EFECE6] dark:bg-[#1B202C] text-stone-800 dark:text-stone-200"
                }`}
              >
                {isChosen ? <Check className="w-5 h-5" /> : initial}
              </div>
              <span className="font-extrabold text-sm sm:text-base truncate max-w-full">
                {player.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Confirmation Panel */}
      <AnimatePresence>
        {selectedPlayer && (
          <motion.div
            id="vote-confirmation-card"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 18 }}
            transition={{ duration: 0.2 }}
            className="bg-white dark:bg-[#141821] border border-rose-500/40 p-5 sm:p-6 rounded-3xl space-y-4 shadow-xl"
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-rose-500/12 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="font-extrabold text-stone-900 dark:text-white text-base">
                  پشتڕاستی دێ دەنگێ خوە دەیە {selectedPlayer.name}؟
                </h3>
                <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
                  ئەگەر ئەو بێگونەهـ بیت، ئیمپۆستەر د ڤێ گەڕێ دا سەردکەڤیت.
                </p>
              </div>
            </div>

            <div className="flex gap-2.5">
              <button
                type="button"
                id="btn-confirm-vote"
                onClick={handleConfirmVote}
                className="flex-1 min-h-[50px] bg-rose-600 hover:bg-rose-500 text-white font-extrabold rounded-xl transition-colors text-sm flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <Check className="w-4 h-4 shrink-0" />
                <span>بەڵێ، دەرێخە</span>
              </button>
              <button
                type="button"
                id="btn-cancel-vote"
                onClick={handleCancelVote}
                className="min-h-[50px] px-5 bg-[#EFECE6] dark:bg-[#1B202C] hover:bg-stone-200 dark:hover:bg-[#252C3B] text-stone-800 dark:text-stone-200 font-bold rounded-xl transition-colors text-sm flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <X className="w-4 h-4 shrink-0" />
                <span>نەخێر</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
