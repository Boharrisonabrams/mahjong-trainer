// Re-export everything from the mahjong engine
export * from './mahjong-engine';

// Version information
export const SHARED_VERSION = '1.0.0';

// Utility functions that might be used across client and server
export function isValidTileId(id: string): boolean {
  return /^[a-z_]+-[a-z_0-9]+-[a-z0-9]+$/.test(id);
}

export function generateGameId(): string {
  return `game-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export function generatePlayerId(): string {
  return `player-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

// Constants that might be useful across the application
export const MAX_PLAYERS = 4;
export const MIN_PLAYERS = 2;

export const AMERICAN_MAHJONG_TILE_COUNT = 152; // 144 + 8 jokers
export const STANDARD_MAHJONG_TILE_COUNT = 144;
export const CHINESE_CLASSICAL_TILE_COUNT = 152; // 144 + 8 flowers
