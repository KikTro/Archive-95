
export enum GameState {
  BOOT = 'BOOT',
  DESKTOP = 'DESKTOP',
  PLAYING = 'PLAYING',
  GAMEOVER = 'GAMEOVER'
}

export interface ImageTask {
  id: string;
  url: string;
  isCursed: boolean;
  filter: string;
  metadata: {
    subject: string;
    timestamp: string;
    dangerLevel: number;
  };
}

export interface PopUp {
  id: string;
  title: string;
  message: string;
  x: number;
  y: number;
  type: 'error' | 'ad' | 'warning';
}

export interface GameStats {
  score: number;
  ramUsage: number;
  sortedCount: number;
}
