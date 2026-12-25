import React, { useState } from "react";
import {
  Users,
  Shield,
  Clock,
  Shuffle,
  Plus,
  Minus,
  Info,
  ArrowLeft,
  Play,
  X,
  Flame,
} from "lucide-react";
import { GameSettings } from "../types";
import { CATEGORIES_MAP, wordsData } from "../wordsData";
import { soundManager } from "../soundEffects";
import { motion, AnimatePresence } from "motion/react";
import { BrandLogo } from "./BrandLogo";
import { PWAInstallButton } from "./PWAInstallButton";
import heroVisual from "../assets/images/bargaray_hero_visual_1798214892930.jpg";

interface SetupScreenProps {
  settings: GameSettings;
  setSettings: React.Dispatch<React.SetStateAction<GameSettings>>;
  playerNames: string[];
  setPlayerNames: (names: string[]) => void;
  onStart: () => void;
}

const DEFAULT_NAMES = [
  "دلبین",
  "ئاڤان",
  "دیار",
  "هێلین",
  "زاخۆیی",
  "ئالان",
  "شێروان",
  "سۆزدار",
  "رێبین",
  "دانا",
  "جانۆ",
  "کۆژین",
];

export default function SetupScreen({
  settings,
  setSettings,
  playerNames,
  setPlayerNames,
  onStart,
}: SetupScreenProps) {
  const [activeTab, setActiveTab] = useState<"basic" | "players">("basic");
  const [showRulesModal, setShowRulesModal] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const handlePlayerCountChange = (newCount: number) => {
    if (newCount < 3 || newCount > 12) return;
    soundManager.playClick();

    let newImpostors = settings.impostorsCount;
    if (newImpostors >= newCount - 1) {
      newImpostors = Math.max(1, newCount - 2);
    }

    setSettings((prev) => ({
      ...prev,
      playersCount: newCount,
      impostorsCount: newImpostors,
    }));

    if (playerNames.length < newCount) {
      const updatedNames = [...playerNames];
      while (updatedNames.length < newCount) {
        updatedNames.push(`یاریزان ${updatedNames.length + 1}`);
      }
      setPlayerNames(updatedNames);
    } else if (playerNames.length > newCount) {
      setPlayerNames(playerNames.slice(0, newCount));
    }
  };

  const handleImpostorCountChange = (newCount: number) => {
    if (newCount < 1 || newCount >= settings.playersCount - 1) return;
    soundManager.playClick();
    setSettings((prev) => ({ ...prev, impostorsCount: newCount }));
  };

  const handleTimerChange = (seconds: number) => {
    if (seconds < 30 || seconds > 600) return;
    soundManager.playClick();
    setSettings((prev) => ({ ...prev, timerDuration: seconds }));
  };

  const handleCategoryChange = (cat: string) => {
    soundManager.playClick();
    setSettings((prev) => ({ ...prev, category: cat }));
  };

  const handleNameChange = (index: number, val: string) => {
    const updated = [...playerNames];
    updated[index] = val;
    setPlayerNames(updated);
  };

  const handleRandomizeNames = () => {
    soundManager.playClick();
    const shuffled = [...DEFAULT_NAMES].sort(() => 0.5 - Math.random());
    const updated = playerNames.map(
      (_, i) => shuffled[i % shuffled.length] || `یاریزان ${i + 1}`
    );
    setPlayerNames(updated);
  };

  const isFormValid = playerNames.every((name) => name.trim().length > 0);
  const categoryWordCount =
    settings.category === "all"
      ? wordsData.length
      : wordsData.filter((w) => w.category === settings.category).length;

  const handleStartClick = () => {
    if (!isFormValid) return;
    soundManager.playWin();
    onStart();
  };

  return (
    <div
      className="w-full max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch"
      id="setup-screen-container"
    >
      {/* Brand Showcase Column (Compact on mobile, editorial hero card on desktop) */}
      <section className="lg:col-span-5 flex flex-col gap-5" id="setup-header">
        {/* Desktop Artwork Hero Card */}
        <div className="hidden lg:flex relative flex-1 min-h-[380px] rounded-3xl overflow-hidden border border-[#E6E2D9] dark:border-[#232936] bg-[#0F131A] flex-col justify-end">
          {!heroImgFailed ? (
            <img
              src={heroVisual}
              alt="BARGARAY-e tabletop social deduction cards"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-[#161B26] via-[#0F131A] to-[#26111B]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0C0F14] via-[#0C0F14]/60 to-transparent" />

          <div className="relative z-10 p-8 space-y-5">
            <BrandLogo size={68} className="ring-2 ring-amber-500/30 shadow-2xl" />
            <div className="space-y-2">
              <h1
                dir="ltr"
                className="text-5xl font-extrabold tracking-tight text-white"
                style={{ fontFamily: "var(--font-display)" }}
              >
                BARGARAY-e
              </h1>
              <p className="text-stone-300 text-base leading-relaxed max-w-xs">
                یاریا ئیمپۆستەر ب زمانێ کوردی (بادینی) ل سەر ئێک مۆبایل. کی ژ
                هەڤالێن تە درەوینە؟
              </p>
            </div>

            <div className="flex items-center gap-2.5 text-xs font-medium text-stone-300/90 tabular-nums pt-2 border-t border-white/10">
              <span>٣–١٢ یاریزان</span>
              <span aria-hidden="true">·</span>
              <span>{wordsData.length} پەیڤێن بادینی</span>
              <span aria-hidden="true">·</span>
              <span>بێ ئینتەرنێت</span>
            </div>

            <div className="flex items-center gap-3 pt-1">
              <button
                type="button"
                id="btn-show-rules-desktop"
                onClick={() => {
                  soundManager.playClick();
                  setShowRulesModal(true);
                }}
                className="min-h-[44px] px-4 inline-flex items-center gap-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold backdrop-blur-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <Info className="w-4 h-4 shrink-0" />
                <span>یاسایێن یاریێ</span>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Compact Brand Header */}
        <div className="lg:hidden flex flex-col items-center text-center pt-1 pb-1">
          <BrandLogo
            size={76}
            className="mb-4 ring-1 ring-amber-500/25 shadow-xl"
          />
          <h1
            dir="ltr"
            className="text-4xl font-extrabold tracking-tight text-stone-900 dark:text-white"
            style={{ fontFamily: "var(--font-display)" }}
            id="main-title"
          >
            BARGARAY-e
          </h1>
          <p
            className="text-stone-600 dark:text-stone-400 mt-2 text-sm max-w-xs leading-relaxed"
            id="main-subtitle"
          >
            یاریا ئیمپۆستەر ب دیالێکتێ بادینی ل سەر ئێک مۆبایل.
          </p>
          <div className="mt-3 flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400 tabular-nums">
            <span>{wordsData.length} پەیڤ</span>
            <span aria-hidden="true">·</span>
            <span>٣–١٢ یاریزان</span>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              id="btn-show-rules"
              onClick={() => {
                soundManager.playClick();
                setShowRulesModal(true);
              }}
              className="text-amber-600 dark:text-amber-400 font-bold hover:underline cursor-pointer"
            >
              یاسایێن یاریێ
            </button>
          </div>
        </div>

        {/* Mobile Install Card CTA (auto-hides when already installed or unsupported) */}
        <div className="lg:hidden empty:hidden">
          <PWAInstallButton variant="card" />
        </div>
      </section>

      {/* Interactive Configuration Panel */}
      <section className="lg:col-span-7 flex flex-col">
        <div className="bg-white dark:bg-[#141821] border border-[#E6E2D9] dark:border-[#232936] rounded-3xl p-5 sm:p-7 flex-1 flex flex-col">
          {/* Segmented Control Tabs */}
          <div
            className="grid grid-cols-2 gap-1.5 bg-[#EFECE6] dark:bg-[#0C0F14] p-1.5 rounded-2xl mb-6"
            id="setup-tabs"
          >
            <button
              type="button"
              id="tab-basic-settings"
              onClick={() => {
                soundManager.playClick();
                setActiveTab("basic");
              }}
              className={`min-h-[44px] px-3 rounded-xl font-bold text-sm transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === "basic"
                  ? "bg-white dark:bg-[#1B202C] text-stone-900 dark:text-white shadow-sm"
                  : "text-stone-500 dark:text-stone-400 hover:text-stone-800 dark:hover:text-stone-200"
              }`}
            >
              رێکخستنێن یاریێ
            </button>
            <button
              type="button"
              id="tab-player-names"
              onClick={() => {
                soundManager.playClick();
                setActiveTab("players");
              }}
              className={`min-h-[44px] px-3 rounded-xl font-bold text-sm transition-colors whitespace-nowrap tabular-nums cursor-pointer ${
                activeTab === "players"
                  ? "bg-white dark:bg-[#1B202C] text-stone-900 dark:text-white shadow-sm"
                  : "text-stone-500 dark:text-stone-400 hover:text-stone-800 dark:hover:text-stone-200"
              }`}
            >
              ناڤێن یاریزانان ({playerNames.length})
            </button>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === "basic" ? (
              <motion.div
                key="basic"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
                className="flex-1 flex flex-col justify-between gap-6"
                id="basic-settings-panel"
              >
                <div className="space-y-6">
                  {/* Player & Impostor Counters Side-by-Side on sm+ */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Players Count */}
                    <div className="space-y-2.5" id="player-count-picker">
                      <div className="flex items-center justify-between text-sm">
                        <span className="flex items-center gap-2 font-bold text-stone-800 dark:text-stone-200">
                          <Users className="w-4 h-4 text-amber-500" />
                          یاریزان
                        </span>
                        <span className="font-extrabold text-lg text-stone-900 dark:text-white tabular-nums">
                          {settings.playersCount}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          id="btn-decrease-players"
                          onClick={() =>
                            handlePlayerCountChange(settings.playersCount - 1)
                          }
                          disabled={settings.playersCount <= 3}
                          aria-label="کێمکرنا یاریزانان"
                          className="w-12 h-12 shrink-0 flex items-center justify-center rounded-xl bg-[#EFECE6] dark:bg-[#1B202C] text-stone-800 dark:text-stone-100 hover:bg-stone-200 dark:hover:bg-[#252C3B] disabled:opacity-35 transition-colors cursor-pointer"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <div className="flex-1 flex gap-1 h-1.5 bg-[#EFECE6] dark:bg-[#1B202C] rounded-full overflow-hidden">
                          {Array.from({ length: 10 }).map((_, i) => (
                            <div
                              key={i}
                              className={`flex-1 transition-colors duration-200 ${
                                i + 3 <= settings.playersCount
                                  ? "bg-amber-500"
                                  : "bg-transparent"
                              }`}
                            />
                          ))}
                        </div>
                        <button
                          type="button"
                          id="btn-increase-players"
                          onClick={() =>
                            handlePlayerCountChange(settings.playersCount + 1)
                          }
                          disabled={settings.playersCount >= 12}
                          aria-label="زێدەکرنا یاریزانان"
                          className="w-12 h-12 shrink-0 flex items-center justify-center rounded-xl bg-[#EFECE6] dark:bg-[#1B202C] text-stone-800 dark:text-stone-100 hover:bg-stone-200 dark:hover:bg-[#252C3B] disabled:opacity-35 transition-colors cursor-pointer"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Impostors Count */}
                    <div className="space-y-2.5" id="impostor-count-picker">
                      <div className="flex items-center justify-between text-sm">
                        <span className="flex items-center gap-2 font-bold text-stone-800 dark:text-stone-200">
                          <Shield className="w-4 h-4 text-rose-500" />
                          ئیمپۆستەر
                        </span>
                        <span className="font-extrabold text-lg text-rose-600 dark:text-rose-400 tabular-nums">
                          {settings.impostorsCount}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          id="btn-decrease-impostors"
                          onClick={() =>
                            handleImpostorCountChange(
                              settings.impostorsCount - 1
                            )
                          }
                          disabled={settings.impostorsCount <= 1}
                          className="h-12 flex items-center justify-center gap-1 rounded-xl bg-[#EFECE6] dark:bg-[#1B202C] text-stone-800 dark:text-stone-100 hover:bg-stone-200 dark:hover:bg-[#252C3B] disabled:opacity-35 font-bold text-xs transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <Minus className="w-3.5 h-3.5" />
                          کێمکرن
                        </button>
                        <button
                          type="button"
                          id="btn-increase-impostors"
                          onClick={() =>
                            handleImpostorCountChange(
                              settings.impostorsCount + 1
                            )
                          }
                          disabled={
                            settings.impostorsCount >= settings.playersCount - 2
                          }
                          className="h-12 flex items-center justify-center gap-1 rounded-xl bg-[#EFECE6] dark:bg-[#1B202C] text-stone-800 dark:text-stone-100 hover:bg-stone-200 dark:hover:bg-[#252C3B] disabled:opacity-35 font-bold text-xs transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          زێدەکرن
                        </button>
                      </div>
                    </div>
                  </div>

                  {settings.playersCount < 4 && (
                    <p className="text-xs text-amber-700 dark:text-amber-300 text-center">
                      بۆ ٣ یاریزانان تەنێ ١ ئیمپۆستەر ڕێپێدایە دا یاری دادپەروەر
                      بیت.
                    </p>
                  )}

                  {/* Hairline Divider */}
                  <div className="border-t border-[#E6E2D9] dark:border-[#232936]" />

                  {/* Category Selector */}
                  <div className="space-y-3" id="category-picker">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-stone-800 dark:text-stone-200">
                        پۆلێنا پەیڤان
                      </span>
                      <span className="text-xs text-stone-500 dark:text-stone-400 tabular-nums">
                        {categoryWordCount} پەیڤ
                      </span>
                    </div>
                    <div
                      className="grid grid-cols-2 sm:grid-cols-3 gap-2"
                      id="categories-grid"
                    >
                      {Object.entries(CATEGORIES_MAP).map(([key, label]) => {
                        const active = settings.category === key;
                        const isAll = key === "all";
                        return (
                          <button
                            type="button"
                            key={key}
                            id={`category-${key}`}
                            onClick={() => handleCategoryChange(key)}
                            className={`${
                              isAll ? "col-span-2 sm:col-span-3" : ""
                            } min-h-[46px] px-3 py-2 text-center rounded-xl text-xs sm:text-sm font-bold transition-colors border whitespace-nowrap truncate cursor-pointer ${
                              active
                                ? "bg-stone-900 text-white border-stone-900 dark:bg-amber-500 dark:text-stone-950 dark:border-amber-500"
                                : "bg-[#F6F5F1] dark:bg-[#1B202C] text-stone-700 dark:text-stone-300 border-transparent hover:border-stone-300 dark:hover:border-[#323A4C]"
                            }`}
                          >
                            {label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Difficulty & Timer */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Difficulty Toggle */}
                    <div className="space-y-3" id="difficulty-picker">
                      <span className="flex items-center gap-2 font-bold text-sm text-stone-800 dark:text-stone-200">
                        <Flame className="w-4 h-4 text-rose-500" />
                        ئاستێ زەحمەتیێ
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        {(
                          [
                            { id: "hard", label: "ب زەحمەت" },
                            { id: "extreme", label: "بێ زانیاری" },
                          ] as const
                        ).map((opt) => {
                          const active = settings.difficulty === opt.id;
                          return (
                            <button
                              type="button"
                              key={opt.id}
                              id={`difficulty-btn-${opt.id}`}
                              onClick={() => {
                                soundManager.playClick();
                                setSettings((prev) => ({
                                  ...prev,
                                  difficulty: opt.id,
                                }));
                              }}
                              className={`min-h-[44px] px-2 rounded-xl text-xs font-bold transition-colors border cursor-pointer whitespace-nowrap ${
                                active
                                  ? opt.id === "extreme"
                                    ? "bg-rose-600 text-white border-rose-600"
                                    : "bg-stone-900 text-white border-stone-900 dark:bg-white dark:text-stone-950 dark:border-white"
                                  : "bg-[#F6F5F1] dark:bg-[#1B202C] text-stone-600 dark:text-stone-300 border-transparent hover:border-stone-300 dark:hover:border-[#323A4C]"
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Timer Selector */}
                    <div className="space-y-3" id="timer-picker">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-2 font-bold text-sm text-stone-800 dark:text-stone-200">
                          <Clock className="w-4 h-4 text-amber-500" />
                          دەمێ گۆتوبێژێ
                        </span>
                        <span className="text-xs font-bold text-stone-500 dark:text-stone-400 tabular-nums">
                          {Math.floor(settings.timerDuration / 60)} خۆلەک
                        </span>
                      </div>
                      <div className="grid grid-cols-4 gap-1.5">
                        {[60, 120, 180, 300].map((sec) => {
                          const active = settings.timerDuration === sec;
                          return (
                            <button
                              type="button"
                              key={sec}
                              id={`timer-btn-${sec}`}
                              onClick={() => handleTimerChange(sec)}
                              className={`min-h-[44px] rounded-xl text-xs font-bold tabular-nums transition-colors border cursor-pointer whitespace-nowrap ${
                                active
                                  ? "bg-stone-900 text-white border-stone-900 dark:bg-white dark:text-stone-950 dark:border-white"
                                  : "bg-[#F6F5F1] dark:bg-[#1B202C] text-stone-600 dark:text-stone-300 border-transparent hover:border-stone-300 dark:hover:border-[#323A4C]"
                              }`}
                            >
                              {sec / 60} خ
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Primary Actions */}
                <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                  <button
                    type="button"
                    id="btn-goto-players"
                    onClick={() => {
                      soundManager.playClick();
                      setActiveTab("players");
                    }}
                    className="sm:flex-1 min-h-[52px] px-5 bg-[#EFECE6] dark:bg-[#1B202C] hover:bg-stone-200 dark:hover:bg-[#252C3B] text-stone-900 dark:text-stone-100 font-bold rounded-2xl transition-colors text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
                  >
                    <span>ناڤێن یاریزانان</span>
                    <ArrowLeft className="w-4 h-4 shrink-0" />
                  </button>
                  <button
                    type="button"
                    id="btn-quick-start"
                    onClick={handleStartClick}
                    disabled={!isFormValid}
                    className="sm:flex-[1.3] min-h-[52px] px-6 bg-rose-600 hover:bg-rose-500 active:scale-[0.99] text-white font-extrabold rounded-2xl transition-all text-base inline-flex items-center justify-center gap-2 disabled:opacity-45 whitespace-nowrap cursor-pointer shadow-lg shadow-rose-600/20"
                  >
                    <Play className="w-4 h-4 fill-current shrink-0" />
                    <span>دەستپێکرنا یاریێ</span>
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="players"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
                className="flex-1 flex flex-col justify-between gap-5"
                id="players-settings-panel"
              >
                <div className="space-y-4">
                  <div
                    className="flex items-center justify-between gap-3"
                    id="players-actions"
                  >
                    <p className="text-stone-500 dark:text-stone-400 text-xs sm:text-sm">
                      ناڤێ هەر یاریزانەکی بنڤیسە
                    </p>
                    <button
                      type="button"
                      id="btn-shuffle-names"
                      onClick={handleRandomizeNames}
                      className="min-h-[40px] px-3.5 inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 dark:text-amber-400 bg-amber-500/12 hover:bg-amber-500/20 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Shuffle className="w-3.5 h-3.5" />
                      <span>ناڤێن کوردی</span>
                    </button>
                  </div>

                  <div
                    className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[340px] overflow-y-auto custom-scroll pl-1"
                    id="names-input-list"
                  >
                    {playerNames.map((name, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2.5 bg-[#F6F5F1] dark:bg-[#0C0F14] px-3 py-1.5 rounded-xl border border-[#E6E2D9] dark:border-[#232936] focus-within:border-amber-500 transition-colors"
                      >
                        <span className="w-7 h-7 rounded-lg bg-[#E6E2D9] dark:bg-[#1B202C] text-stone-700 dark:text-stone-300 flex items-center justify-center font-bold text-xs tabular-nums shrink-0">
                          {idx + 1}
                        </span>
                        <input
                          id={`player-name-input-${idx}`}
                          type="text"
                          value={name}
                          onChange={(e) =>
                            handleNameChange(idx, e.target.value)
                          }
                          placeholder={`یاریزان ${idx + 1}`}
                          maxLength={15}
                          className="flex-1 min-w-0 bg-transparent border-0 outline-none text-stone-900 dark:text-stone-100 font-bold text-sm placeholder-stone-400 dark:placeholder-stone-500 h-10"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  id="btn-start-game"
                  onClick={handleStartClick}
                  disabled={!isFormValid}
                  className="w-full min-h-[52px] bg-rose-600 hover:bg-rose-500 active:scale-[0.99] text-white font-extrabold rounded-2xl transition-all text-base inline-flex items-center justify-center gap-2 disabled:opacity-45 disabled:pointer-events-none cursor-pointer shadow-lg shadow-rose-600/20"
                >
                  <Play className="w-4 h-4 fill-current shrink-0" />
                  <span>دەستپێکرنا یاریێ</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Rules Modal */}
      <AnimatePresence>
        {showRulesModal && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/65 backdrop-blur-sm">
            <motion.div
              initial={{ y: 24, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 24, opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="bg-white dark:bg-[#141821] border border-[#E6E2D9] dark:border-[#232936] p-6 rounded-3xl max-w-md w-full text-right space-y-5 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-extrabold text-stone-900 dark:text-white">
                  یاسایێن یاریا <span dir="ltr">BARGARAY-e</span>
                </h3>
                <button
                  type="button"
                  onClick={() => setShowRulesModal(false)}
                  aria-label="داخستن"
                  className="w-9 h-9 rounded-full flex items-center justify-center text-stone-500 hover:bg-stone-100 dark:hover:bg-[#1B202C] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <ol className="space-y-3 text-sm text-stone-600 dark:text-stone-300 leading-relaxed divide-y divide-[#E6E2D9] dark:divide-[#232936]">
                <li className="pt-0 pb-3">
                  <strong className="text-stone-900 dark:text-stone-100">
                    ١. مۆبایلێ بدە دەستێ یەک ب یەک:
                  </strong>{" "}
                  هەر یاریزانەک ب تەنێ کارتا خۆ دبینیت و پاشی ڤەدشێریت.
                </li>
                <li className="py-3">
                  <strong className="text-emerald-600 dark:text-emerald-400">
                    ٢. بێگونەهـ:
                  </strong>{" "}
                  پەیڤا نهێنی و زانیارییا تەمام دبینن.
                </li>
                <li className="py-3">
                  <strong className="text-rose-600 dark:text-rose-400">
                    ٣. ئیمپۆستەر:
                  </strong>{" "}
                  پەیڤێ نابینیت — تەنێ زانیارییەکا گشتی و ب زەحمەت وەردگریت دا
                  کەشف نەبیت.
                </li>
                <li className="py-3">
                  <strong className="text-stone-900 dark:text-stone-100">
                    ٤. گۆتوبێژ و دەنگدان:
                  </strong>{" "}
                  پرسیاران ژ هەڤ بکەن و بڕیارێ بدەن کا کییە درەوین.
                </li>
              </ol>
              <button
                type="button"
                onClick={() => setShowRulesModal(false)}
                className="w-full min-h-[48px] bg-stone-900 dark:bg-amber-500 text-white dark:text-stone-950 font-extrabold rounded-2xl transition-colors cursor-pointer"
              >
                فێم کر
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
