export declare enum MahjongVariant {
    AMERICAN = "american",
    RIICHI = "riichi",
    CHINESE_CLASSICAL = "chinese_classical"
}
export declare enum TileSuit {
    DOTS = "dots",// 筒子/circles
    BAMBOO = "bamboo",// 条子/sticks  
    CHARACTERS = "characters",// 万子/numbers
    HONORS = "honors",// 字牌 (winds + dragons)
    FLOWERS = "flowers",// 花牌 (seasons + flowers)
    JOKERS = "jokers"
}
export declare enum HonorTile {
    EAST_WIND = "east_wind",
    SOUTH_WIND = "south_wind",
    WEST_WIND = "west_wind",
    NORTH_WIND = "north_wind",
    RED_DRAGON = "red_dragon",
    GREEN_DRAGON = "green_dragon",
    WHITE_DRAGON = "white_dragon"
}
export declare enum FlowerTile {
    SPRING = "spring",
    SUMMER = "summer",
    AUTUMN = "autumn",
    WINTER = "winter",
    PLUM = "plum",
    ORCHID = "orchid",
    CHRYSANTHEMUM = "chrysanthemum",
    BAMBOO_FLOWER = "bamboo_flower"
}
export interface Tile {
    id: string;
    suit: TileSuit;
    value?: number;
    honor?: HonorTile;
    flower?: FlowerTile;
    isJoker?: boolean;
    isRed?: boolean;
}
export declare enum MeldType {
    CHI = "chi",// Sequence (123)
    PON = "pon",// Triplet (111) 
    KONG = "kong",// Quad (1111)
    PAIR = "pair",// Eyes/Head (11)
    SPECIAL = "special"
}
export interface Meld {
    type: MeldType;
    tiles: Tile[];
    isConcealed: boolean;
    isPromoted?: boolean;
}
export interface Hand {
    tiles: Tile[];
    melds: Meld[];
    winningTile?: Tile;
    variant: MahjongVariant;
}
export declare enum GamePhase {
    DEALING = "dealing",
    PLAYING = "playing",
    CHARLESTON = "charleston",// American Mahjong
    FINISHED = "finished"
}
export declare enum Wind {
    EAST = "east",
    SOUTH = "south",
    WEST = "west",
    NORTH = "north"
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
    deadWall: Tile[];
    turn: number;
}
export interface AmericanCard {
    year: number;
    categories: AmericanCategory[];
}
export interface AmericanCategory {
    name: string;
    patterns: AmericanPattern[];
}
export interface AmericanPattern {
    description: string;
    value: number;
    combinations: string[];
    isConcealed?: boolean;
    isExposed?: boolean;
}
export declare enum RiichiYaku {
    RIICHI = "riichi",
    TANYAO = "tanyao",
    PINFU = "pinfu",
    YAKUMAN = "yakuman"
}
export interface RiichiScore {
    han: number;
    fu: number;
    yaku: RiichiYaku[];
    points: number;
}
export declare function createTile(suit: TileSuit, value?: number, honor?: HonorTile, flower?: FlowerTile): Tile;
export declare function createStandardTileSet(variant: MahjongVariant): Tile[];
export declare class MahjongEngine {
    private gameState;
    constructor(variant: MahjongVariant, playerNames: string[]);
    private initializeGame;
    private shuffleTiles;
    dealInitialTiles(): void;
    drawTile(playerId: string): Tile | null;
    discardTile(playerId: string, tileId: string): boolean;
    canFormMeld(tiles: Tile[], type: MeldType): boolean;
    evaluateHand(hand: Hand): {
        isWinning: boolean;
        score?: number;
        patterns?: string[];
    };
    getGameState(): GameState;
    exportGameState(): string;
    static importGameState(serializedState: string): MahjongEngine;
}
export declare function analyzeTileDistribution(hand: Hand): {
    [suit: string]: number;
};
export declare function findPotentialMelds(tiles: Tile[]): Meld[];
export declare function calculateEfficiency(hand: Hand): number;
export declare function calculateAmericanScore(hand: Hand, card: AmericanCard): number;
export declare function calculateRiichiScore(hand: Hand, gameContext: any): RiichiScore;
export declare function calculateChineseScore(hand: Hand): number;
//# sourceMappingURL=mahjong-engine.d.ts.map