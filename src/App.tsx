import React, { useState, useEffect } from "react";
import { GameStage, Player, GameSettings } from "./types";
import { wordsData, WordItem } from "./wordsData";
import { soundManager } from "./soundEffects";

import SetupScreen from "./components/SetupScreen";
import HandingScreen from "./components/HandingScreen";
import DiscussionScreen from "./components/DiscussionScreen";
import VotingScreen from "./components/VotingScreen";
import RevealScreen from "./components/RevealScreen";
import { BrandLogo } from "./components/BrandLogo";
import { PWAInstallButton } from "./components/PWAInstallButton";
import { OfflineIndicator } from "./components/OfflineIndicator";

import { motion, AnimatePresence } from "motion/react";
import { Moon, Sun, Volume2, VolumeX } from "lucide-react";

export default function App() {
  const [gameStage, setGameStage] = useState<GameStage>("setup");
  const [settings, setSettings] = useState<GameSettings>({
    playersCount: 4,
    impostorsCount: 1,
    category: "all",
    timerDuration: 180,
    difficulty: "hard",
  });

  // Default to obsidian dark theme for the party spy atmosphere
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem("bargaray_theme");
      if (saved === "light") return false;
      return true;
    } catch {
      return true;
    }
  });

  const [muted, setMuted] = useState<boolean>(() => soundManager.isMuted());

  useEffect(() => {
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (darkMode) {
      document.documentElement.classList.add("dark");
      themeMeta?.setAttribute("content", "#0C0F14");
      try {
        localStorage.setItem("bargaray_theme", "dark");
      } catch {}
    } else {
      document.documentElement.classList.remove("dark");
      themeMeta?.setAttribute("content", "#F6F5F1");
      try {
        localStorage.setItem("bargaray_theme", "light");
      } catch {}
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    soundManager.playClick();
    setDarkMode((prev) => !prev);
  };

  const toggleSound = () => {
    const nextMuted = soundManager.toggleMute();
    setMuted(nextMuted);
    if (!nextMuted) {
      soundManager.playClick();
    }
  };

  const [playerNames, setPlayerNames] = useState<string[]>([
    "یاریزان ١",
    "یاریزان ٢",
    "یاریزان ٣",
    "یاریزان ٤",
  ]);

  const [players, setPlayers] = useState<Player[]>([]);
  const [currentWord, setCurrentWord] = useState<WordItem | null>(null);
  const [votedPlayer, setVotedPlayer] = useState<Player | null>(null);
  const [playedWordIds, setPlayedWordIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem("bargaray_played_words_v2");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Safe fallback
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        "bargaray_played_words_v2",
        JSON.stringify(playedWordIds)
      );
    } catch {
      // Safe fallback
    }
  }, [playedWordIds]);

  useEffect(() => {
    try {
      const savedNames = localStorage.getItem("impostor_player_names");
      if (savedNames) {
        const parsed = JSON.parse(savedNames);
        if (Array.isArray(parsed) && parsed.length >= 3) {
          setPlayerNames(parsed);
          setSettings((prev) => ({
            ...prev,
            playersCount: parsed.length,
            impostorsCount: Math.min(
              prev.impostorsCount,
              Math.max(1, parsed.length - 2)
            ),
          }));
        }
      }
    } catch {
      // Safe fallback
    }
  }, []);

  const handleStartGame = () => {
    soundManager.playClick();

    try {
      localStorage.setItem(
        "impostor_player_names",
        JSON.stringify(playerNames)
      );
    } catch {
      // Safe fallback
    }

    let availableWords = wordsData;
    if (settings.category !== "all") {
      availableWords = wordsData.filter(
        (w) => w.category === settings.category
      );
    }

    let unplayedWords = availableWords.filter(
      (w) => !playedWordIds.includes(w.id)
    );

    let resetBucket = false;
    if (unplayedWords.length === 0) {
      unplayedWords = availableWords;
      resetBucket = true;
    }

    const randomWord =
      unplayedWords[Math.floor(Math.random() * unplayedWords.length)];
    setCurrentWord(randomWord);

    if (randomWord) {
      setPlayedWordIds((prev) => {
        if (resetBucket) {
          const otherIds =
            settings.category === "all"
              ? []
              : prev.filter(
                  (id) => !availableWords.some((w) => w.id === id)
                );
          return [...otherIds, randomWord.id];
        }
        return prev.includes(randomWord.id) ? prev : [...prev, randomWord.id];
      });
    }

    const tempPlayers: Player[] = playerNames.map((name, i) => ({
      id: `player_${i}`,
      name: name.trim() || `یاریزان ${i + 1}`,
      role: "innocent",
      hasSeenCard: false,
    }));

    const indices = Array.from({ length: tempPlayers.length }, (_, i) => i);
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }

    for (let i = 0; i < settings.impostorsCount; i++) {
      tempPlayers[indices[i]].role = "impostor";
    }

    setPlayers(tempPlayers);
    setVotedPlayer(null);
    setGameStage("handing");
  };

  const handleHandingComplete = () => setGameStage("discussion");
  const handleStartVoting = () => setGameStage("voting");

  const handleVotePlayer = (player: Player) => {
    setVotedPlayer(player);
    setGameStage("reveal");
  };

  const handlePlayAgain = () => {
    soundManager.playClick();
    handleStartGame();
  };

  const handleBackToSetup = () => {
    soundManager.playClick();
    setGameStage("setup");
    setVotedPlayer(null);
    setCurrentWord(null);
  };

  return (
    <div
      className="min-h-dvh tabletop-bg flex flex-col justify-between px-4 sm:px-6 pt-safe pb-safe transition-colors duration-200"
      id="app-root-container"
    >
      {/* Compact Top App Bar */}
      <header
        className="w-full max-w-5xl mx-auto h-14 flex items-center justify-between gap-4 border-b border-[#E6E2D9]/80 dark:border-[#232936]/80"
        id="app-header-bar"
      >
        <button
          type="button"
          onClick={handleBackToSetup}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer"
          aria-label="BARGARAY-e سەرەتا"
        >
          <BrandLogo size={32} />
          <span
            dir="ltr"
            className="text-lg font-extrabold tracking-tight text-stone-900 dark:text-white"
            style={{ fontFamily: "var(--font-display)" }}
          >
            BARGARAY-e
          </span>
        </button>

        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden lg:flex">
            <PWAInstallButton variant="compact" />
          </div>

          <button
            type="button"
            id="btn-toggle-sound"
            onClick={toggleSound}
            aria-label={muted ? "دەنگ ڤەکە" : "دەنگ بێدەنگ بکە"}
            className="w-10 h-10 rounded-xl flex items-center justify-center text-stone-600 dark:text-stone-300 hover:bg-stone-200/70 dark:hover:bg-[#1B202C] transition-colors cursor-pointer"
          >
            {muted ? (
              <VolumeX className="w-4 h-4" />
            ) : (
              <Volume2 className="w-4 h-4" />
            )}
          </button>

          <button
            type="button"
            id="btn-toggle-dark-mode"
            onClick={toggleDarkMode}
            aria-label={darkMode ? "دۆخی رۆناهی" : "دۆخی تاری"}
            className="w-10 h-10 rounded-xl flex items-center justify-center text-stone-600 dark:text-stone-300 hover:bg-stone-200/70 dark:hover:bg-[#1B202C] transition-colors cursor-pointer"
          >
            {darkMode ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-stone-700" />
            )}
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main
        className="flex-1 w-full flex flex-col justify-center items-center py-6 sm:py-8"
        id="game-main-content"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={gameStage}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="w-full"
          >
            {gameStage === "setup" && (
              <SetupScreen
                settings={settings}
                setSettings={setSettings}
                playerNames={playerNames}
                setPlayerNames={setPlayerNames}
                onStart={handleStartGame}
              />
            )}

            {gameStage === "handing" && currentWord && (
              <HandingScreen
                players={players}
                secretWord={currentWord.word}
                hint={currentWord.hint}
                impostorHint={currentWord.impostorHint}
                difficulty={settings.difficulty}
                onComplete={handleHandingComplete}
                onBack={handleBackToSetup}
              />
            )}

            {gameStage === "discussion" && (
              <DiscussionScreen
                duration={settings.timerDuration}
                players={players}
                onStartVoting={handleStartVoting}
              />
            )}

            {gameStage === "voting" && (
              <VotingScreen
                players={players}
                onVotePlayer={handleVotePlayer}
              />
            )}

            {gameStage === "reveal" && votedPlayer && currentWord && (
              <RevealScreen
                votedPlayer={votedPlayer}
                players={players}
                secretWord={currentWord.word}
                hint={currentWord.hint}
                impostorHint={currentWord.impostorHint}
                onPlayAgain={handlePlayAgain}
                onBackToSetup={handleBackToSetup}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Quiet Minimal Footer */}
      <footer
        className="w-full max-w-5xl mx-auto text-center text-stone-400 dark:text-stone-500 text-xs py-3 border-t border-[#E6E2D9]/60 dark:border-[#232936]/60 flex items-center justify-center gap-2"
        id="app-footer"
      >
        <span
          dir="ltr"
          className="font-bold tracking-tight"
          style={{ fontFamily: "var(--font-display)" }}
        >
          BARGARAY-e
        </span>
        <span aria-hidden="true">·</span>
        <span>یاریا ئیمپۆستەر ب بادینی</span>
      </footer>

      <OfflineIndicator />
    </div>
  );
}
