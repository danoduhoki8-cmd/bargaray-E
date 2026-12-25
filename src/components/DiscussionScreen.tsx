import React, { useState, useEffect, useRef, useMemo } from "react";
import { Play, Pause, RotateCcw, Vote, Plus } from "lucide-react";
import { Player } from "../types";
import { soundManager } from "../soundEffects";

interface DiscussionScreenProps {
  duration: number;
  players: Player[];
  onStartVoting: () => void;
}

const RING_RADIUS = 86;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export default function DiscussionScreen({
  duration,
  players,
  onStartVoting,
}: DiscussionScreenProps) {
  const [totalDuration, setTotalDuration] = useState(duration);
  const [timeLeft, setTimeLeft] = useState(duration);
  const [isRunning, setIsRunning] = useState(true);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startingPlayer = useMemo(() => {
    if (!players.length) return null;
    return players[Math.floor(Math.random() * players.length)];
  }, [players]);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          const next = prev - 1;
          if (next <= 10 && next > 0) {
            soundManager.playTick();
          } else if (next === 0) {
            soundManager.playLose();
          }
          return next;
        });
      }, 1000);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning, timeLeft]);

  const handlePlayPause = () => {
    soundManager.playClick();
    setIsRunning((prev) => !prev);
  };

  const handleReset = () => {
    soundManager.playClick();
    setIsRunning(false);
    setTotalDuration(duration);
    setTimeLeft(duration);
  };

  const handleAddTime = () => {
    soundManager.playClick();
    setTotalDuration((prev) => Math.max(prev, timeLeft + 30));
    setTimeLeft((prev) => prev + 30);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  const progress = totalDuration > 0 ? Math.max(0, timeLeft / totalDuration) : 0;
  const strokeOffset = RING_CIRCUMFERENCE * (1 - progress);
  const isCritical = timeLeft <= 15;
  const isWarning = timeLeft <= 45 && !isCritical;

  const ringStroke = isCritical
    ? "stroke-rose-500"
    : isWarning
    ? "stroke-amber-500"
    : "stroke-emerald-500";

  const timeColor = isCritical
    ? "text-rose-600 dark:text-rose-400"
    : isWarning
    ? "text-amber-600 dark:text-amber-400"
    : "text-stone-900 dark:text-white";

  return (
    <div
      className="w-full max-w-md mx-auto space-y-5"
      id="discussion-screen-container"
    >
      {/* Timer Card */}
      <div
        className="bg-white dark:bg-[#141821] border border-[#E6E2D9] dark:border-[#232936] p-7 rounded-3xl text-center space-y-5"
        id="discussion-timer-card"
      >
        <div className="space-y-1">
          <p className="text-xs font-bold text-amber-600 dark:text-amber-400">
            قۆناغا گۆتوبێژێ
          </p>
          <h2 className="text-2xl font-extrabold text-stone-900 dark:text-white">
            پرسیاران ژ هەڤ بکەن
          </h2>
          {startingPlayer && (
            <p className="text-xs text-stone-500 dark:text-stone-400 pt-1">
              دەستپێک ژ لایێ:{" "}
              <strong className="text-stone-900 dark:text-stone-100">
                {startingPlayer.name}
              </strong>
            </p>
          )}
        </div>

        {/* SVG Radial Countdown Ring */}
        <div className="flex justify-center py-2">
          <div className="relative w-52 h-52 flex items-center justify-center" id="discussion-circular-timer">
            <svg
              className="w-full h-full -rotate-90"
              viewBox="0 0 200 200"
              aria-hidden="true"
            >
              <circle
                cx="100"
                cy="100"
                r={RING_RADIUS}
                fill="none"
                strokeWidth="10"
                className="stroke-[#EFECE6] dark:stroke-[#1B202C]"
              />
              <circle
                cx="100"
                cy="100"
                r={RING_RADIUS}
                fill="none"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={RING_CIRCUMFERENCE}
                strokeDashoffset={strokeOffset}
                className={`${ringStroke} transition-[stroke-dashoffset,stroke] duration-500 ease-linear`}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span
                className={`text-5xl font-extrabold tabular-nums tracking-tight ${timeColor}`}
                style={{ fontFamily: "var(--font-display)" }}
              >
                {formatTime(timeLeft)}
              </span>
              <span className="text-xs font-semibold text-stone-500 dark:text-stone-400 mt-1">
                {timeLeft === 0
                  ? "دەم خلاس بوو"
                  : isRunning
                  ? "دەم دهێتە ژمارتن"
                  : "ڕاگرتی"}
              </span>
            </div>
          </div>
        </div>

        {/* Timer Controls */}
        <div className="flex items-center justify-center gap-3" id="timer-controls">
          <button
            type="button"
            id="btn-reset-timer"
            onClick={handleReset}
            aria-label="دەستپێکرنەڤەیا دەمی"
            className="w-12 h-12 rounded-2xl bg-[#EFECE6] dark:bg-[#1B202C] hover:bg-stone-200 dark:hover:bg-[#252C3B] flex items-center justify-center text-stone-700 dark:text-stone-200 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            type="button"
            id="btn-play-pause-timer"
            onClick={handlePlayPause}
            aria-label={isRunning ? "ڕاگرتن" : "بەردەوامبوون"}
            className={`w-16 h-16 rounded-2xl flex items-center justify-center text-white transition-all active:scale-[0.97] cursor-pointer ${
              isRunning
                ? "bg-amber-500 hover:bg-amber-400 text-stone-950"
                : "bg-stone-900 dark:bg-white dark:text-stone-950 hover:bg-stone-800"
            }`}
          >
            {isRunning ? (
              <Pause className="w-6 h-6 fill-current" />
            ) : (
              <Play className="w-6 h-6 fill-current" />
            )}
          </button>

          <button
            type="button"
            id="btn-add-time"
            onClick={handleAddTime}
            aria-label="زێدەکرنا ٣٠ چرکان"
            className="h-12 px-3 rounded-2xl bg-[#EFECE6] dark:bg-[#1B202C] hover:bg-stone-200 dark:hover:bg-[#252C3B] flex items-center justify-center gap-1 text-xs font-bold text-stone-700 dark:text-stone-200 tabular-nums transition-colors cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>30s</span>
          </button>
        </div>
      </div>

      {/* Concise Guide */}
      <div
        className="px-1 space-y-2 text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed"
        id="discussion-instructions-card"
      >
        <p className="font-bold text-stone-900 dark:text-stone-200">
          رێنماییێن بلەز
        </p>
        <p>
          هەر یاریزانەک زانیارییەکا بچووک لسەر پەیڤێ بێژیت بێ کو ئاشکەرا بکەت — و
          دەمێ گومان ل سەر کەسەکی هەبوو، بڕیارێ بدەن و بچنە دەنگدانێ.
        </p>
      </div>

      {/* Go to Voting */}
      <button
        type="button"
        id="btn-goto-voting"
        onClick={() => {
          soundManager.playClick();
          onStartVoting();
        }}
        className="w-full min-h-[54px] bg-rose-600 hover:bg-rose-500 active:scale-[0.99] text-white font-extrabold rounded-2xl transition-all text-base flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-rose-600/20"
      >
        <Vote className="w-5 h-5 shrink-0" />
        <span>دەستپێکرنا دەنگدانێ</span>
      </button>
    </div>
  );
}
