// ===== CORE TYPES =====

export enum MahjongVariant {
  AMERICAN = 'american',
  RIICHI = 'riichi',
  CHINESE_CLASSICAL = 'chinese_classical'
}

export enum TileSuit {
  DOTS = 'dots',        // 筒子/circles
  BAMBOO = 'bamboo',    // 条子/sticks  
  CHARACTERS = 'characters', // 万子/numbers
  HONORS = 'honors',    // 字牌 (winds + dragons)
  FLOWERS = 'flowers',  // 花牌 (seasons + flowers)
  JOKERS = 'jokers'     // American Mahjong only
}

export enum HonorTile {
  EAST_WIND = 'east_wind',
  SOUTH_WIND = 'south_wind', 
  WEST_WIND = 'west_wind',
  NORTH_WIND = 'north_wind',
  RED_DRAGON = 'red_dragon',
  GREEN_DRAGON = 'green_dragon',
  WHITE_DRAGON = 'white_dragon'
}

export enum FlowerTile {
  SPRING = 'spring',
  SUMMER = 'summer', 
  AUTUMN = 'autumn',
  WINTER = 'winter',
  PLUM = 'plum',
  ORCHID = 'orchid',
  CHRYSANTHEMUM = 'chrysanthemum',
  BAMBOO_FLOWER = 'bamboo_flower'
}

export interface Tile {
  id: string;
  suit: TileSuit;
  value?: number; // 1-9 for suited tiles
  honor?: HonorTile;
  flower?: FlowerTile;
  isJoker?: boolean;
  isRed?: boolean; // Red 5s in Riichi
}

export enum MeldType {
  CHI = 'chi',         // Sequence (123)
  PON = 'pon',         // Triplet (111) 
  KONG = 'kong',       // Quad (1111)
  PAIR = 'pair',       // Eyes/Head (11)
  SPECIAL = 'special'  // American Mahjong special combinations
}

export interface Meld {
  type: MeldType;
  tiles: Tile[];
  isConcealed: boolean;
  isPromoted?: boolean; // Kong promoted from Pon
}

export interface Hand {
  tiles: Tile[];
  melds: Meld[];
  winningTile?: Tile;
  variant: MahjongVariant;
}

export enum GamePhase {
  DEALING = 'dealing',
  PLAYING = 'playing', 
  CHARLESTON = 'charleston', // American Mahjong
  FINISHED = 'finished'
}

export enum Wind {
  EAST = 'east',
  SOUTH = 'south',
  WEST = 'west', 
  NORTH = 'north'
}

export interface Player {
  id: string;
  name: string;
  hand: Hand;
  seatWind: Wind;
  score: number;
  isHuman: boolean;
  isDealer?: boolean;
}

export interface GameState {
  id: string;
  variant: MahjongVariant;
  players: Player[];
  currentPlayer: number;
  phase: GamePhase;
  round: number;
  prevailingWind: Wind;
  wallTiles: Tile[];
  discardPile: Tile[];
  deadWall: Tile[]; // Dora indicators, replacement tiles
  turn: number;
}

// ===== AMERICAN MAHJONG SPECIFIC =====

export interface AmericanCard {
  year: number;
  categories: AmericanCategory[];
}

export interface AmericanCategory {
  name: string; // e.g., "2468", "Consecutive Run", "13579"
  patterns: AmericanPattern[];
}

export interface AmericanPattern {
  description: string;
  value: number; // Points
  combinations: string[]; // Pattern representations
  isConcealed?: boolean;
  isExposed?: boolean;
}

// ===== RIICHI SPECIFIC =====

export enum RiichiYaku {
  RIICHI = 'riichi',
  TANYAO = 'tanyao',
  PINFU = 'pinfu',
  YAKUMAN = 'yakuman'
  // ... many more
}

export interface RiichiScore {
  han: number;
  fu: number;
  yaku: RiichiYaku[];
  points: number;
}

// ===== TILE CREATION UTILITIES =====

export function createTile(suit: TileSuit, value?: number, honor?: HonorTile, flower?: FlowerTile): Tile {
  return {
    id: `${suit}-${value || honor || flower}-${Math.random().toString(36).substr(2, 9)}`,
    suit,
    ...(value !== undefined && { value }),
    ...(honor !== undefined && { honor }),
    ...(flower !== undefined && { flower }),
    isJoker: suit === TileSuit.JOKERS
  };
}

export function createStandardTileSet(variant: MahjongVariant): Tile[] {
  const tiles: Tile[] = [];
  
  // Suited tiles (dots, bamboo, characters) - 4 of each 1-9
  for (const suit of [TileSuit.DOTS, TileSuit.BAMBOO, TileSuit.CHARACTERS]) {
    for (let value = 1; value <= 9; value++) {
      for (let copy = 0; copy < 4; copy++) {
        tiles.push(createTile(suit, value));
      }
    }
  }
  
  // Honor tiles - 4 of each
  for (const honor of Object.values(HonorTile)) {
    for (let copy = 0; copy < 4; copy++) {
      tiles.push(createTile(TileSuit.HONORS, undefined, honor));
    }
  }
  
  // Variant-specific tiles
  switch (variant) {
    case MahjongVariant.CHINESE_CLASSICAL:
      // Add flower tiles
      for (const flower of Object.values(FlowerTile)) {
        tiles.push(createTile(TileSuit.FLOWERS, undefined, undefined, flower));
      }
      break;
      
    case MahjongVariant.AMERICAN:
      // Add 8 jokers
      for (let i = 0; i < 8; i++) {
        tiles.push(createTile(TileSuit.JOKERS));
      }
      break;
      
    case MahjongVariant.RIICHI:
      // Mark red 5s in some tiles
      // Implementation would mark specific tiles as red
      break;
  }
  
  return tiles;
}

// ===== GAME ENGINE STUBS =====

export class MahjongEngine {
  private gameState: GameState;
  
  constructor(variant: MahjongVariant, playerNames: string[]) {
    this.gameState = this.initializeGame(variant, playerNames);
  }
  
  private initializeGame(variant: MahjongVariant, playerNames: string[]): GameState {
    const tiles = this.shuffleTiles(createStandardTileSet(variant));
    const winds = [Wind.EAST, Wind.SOUTH, Wind.WEST, Wind.NORTH];
    const players = playerNames.map((name, index) => ({
      id: `player-${index}`,
      name,
      hand: { tiles: [], melds: [], variant },
      seatWind: winds[index] || Wind.EAST,
      score: variant === MahjongVariant.AMERICAN ? 0 : 25000, // Different starting scores
      isHuman: index === 0, // First player is human by default
      isDealer: index === 0
    }));
    
    return {
      id: `game-${Date.now()}`,
      variant,
      players,
      currentPlayer: 0,
      phase: GamePhase.DEALING,
      round: 1,
      prevailingWind: Wind.EAST,
      wallTiles: tiles,
      discardPile: [],
      deadWall: [],
      turn: 0
    };
  }
  
  private shuffleTiles(tiles: Tile[]): Tile[] {
    const shuffled = [...tiles];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }
  
  public dealInitialTiles(): void {
    // Implementation stub - deal starting hands based on variant
    const tilesPerPlayer = this.gameState.variant === MahjongVariant.AMERICAN ? 13 : 13;
    
    this.gameState.players.forEach(player => {
      player.hand.tiles = this.gameState.wallTiles.splice(0, tilesPerPlayer);
    });
    
    this.gameState.phase = GamePhase.PLAYING;
  }
  
  public drawTile(playerId: string): Tile | null {
    // Implementation stub
    if (this.gameState.wallTiles.length === 0) return null;
    return this.gameState.wallTiles.pop() || null;
  }
  
  public discardTile(playerId: string, tileId: string): boolean {
    // Implementation stub
    const player = this.gameState.players.find(p => p.id === playerId);
    if (!player) return false;
    
    const tileIndex = player.hand.tiles.findIndex(t => t.id === tileId);
    if (tileIndex === -1) return false;
    
    const [discardedTile] = player.hand.tiles.splice(tileIndex, 1);
    this.gameState.discardPile.push(discardedTile);
    
    return true;
  }
  
  public canFormMeld(tiles: Tile[], type: MeldType): boolean {
    // Implementation stub for meld validation
    if (type === MeldType.PAIR) return tiles.length === 2;
    if (type === MeldType.PON) return tiles.length === 3;
    if (type === MeldType.KONG) return tiles.length === 4;
    if (type === MeldType.CHI) return tiles.length === 3;
    return false;
  }
  
  public evaluateHand(hand: Hand): { isWinning: boolean; score?: number; patterns?: string[] } {
    // Implementation stub for hand evaluation
    // This would contain the complex logic for each variant
    return { isWinning: false };
  }
  
  public getGameState(): GameState {
    return { ...this.gameState };
  }
  
  public exportGameState(): string {
    return JSON.stringify(this.gameState);
  }
  
  public static importGameState(serializedState: string): MahjongEngine {
    const gameState = JSON.parse(serializedState);
    const engine = Object.create(MahjongEngine.prototype);
    engine.gameState = gameState;
    return engine;
  }
}

// ===== HAND ANALYSIS UTILITIES =====

export function analyzeTileDistribution(hand: Hand): { [suit: string]: number } {
  const distribution: { [suit: string]: number } = {};
  
  hand.tiles.forEach(tile => {
    const key = tile.suit;
    distribution[key] = (distribution[key] || 0) + 1;
  });
  
  return distribution;
}

export function findPotentialMelds(tiles: Tile[]): Meld[] {
  // Implementation stub for finding possible melds
  return [];
}

export function calculateEfficiency(hand: Hand): number {
  // Implementation stub for hand efficiency calculation
  // Returns number representing how close to winning (0-100)
  return 0;
}

// ===== SCORING UTILITIES =====

export function calculateAmericanScore(hand: Hand, card: AmericanCard): number {
  // Implementation stub for American Mahjong scoring
  return 0;
}

export function calculateRiichiScore(hand: Hand, gameContext: any): RiichiScore {
  // Implementation stub for Riichi scoring
  return {
    han: 0,
    fu: 0,
    yaku: [],
    points: 0
  };
}

export function calculateChineseScore(hand: Hand): number {
  // Implementation stub for Chinese Classical scoring
  return 0;
}
