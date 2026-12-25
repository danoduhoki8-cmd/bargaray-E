export type PlayerRole = 'innocent' | 'impostor';

export type Difficulty = 'hard' | 'extreme';

export interface Player {
  id: string;
  name: string;
  role: PlayerRole;
  hasSeenCard: boolean;
}

export type GameStage = 'setup' | 'handing' | 'discussion' | 'voting' | 'reveal';

export interface GameSettings {
  playersCount: number;
  impostorsCount: number;
  category: string;
  timerDuration: number; // in seconds
  difficulty: Difficulty;
}
