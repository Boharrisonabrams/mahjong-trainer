// ===== CORE TYPES =====
export var MahjongVariant;
(function (MahjongVariant) {
    MahjongVariant["AMERICAN"] = "american";
    MahjongVariant["RIICHI"] = "riichi";
    MahjongVariant["CHINESE_CLASSICAL"] = "chinese_classical";
})(MahjongVariant || (MahjongVariant = {}));
export var TileSuit;
(function (TileSuit) {
    TileSuit["DOTS"] = "dots";
    TileSuit["BAMBOO"] = "bamboo";
    TileSuit["CHARACTERS"] = "characters";
    TileSuit["HONORS"] = "honors";
    TileSuit["FLOWERS"] = "flowers";
    TileSuit["JOKERS"] = "jokers"; // American Mahjong only
})(TileSuit || (TileSuit = {}));
export var HonorTile;
(function (HonorTile) {
    HonorTile["EAST_WIND"] = "east_wind";
    HonorTile["SOUTH_WIND"] = "south_wind";
    HonorTile["WEST_WIND"] = "west_wind";
    HonorTile["NORTH_WIND"] = "north_wind";
    HonorTile["RED_DRAGON"] = "red_dragon";
    HonorTile["GREEN_DRAGON"] = "green_dragon";
    HonorTile["WHITE_DRAGON"] = "white_dragon";
})(HonorTile || (HonorTile = {}));
export var FlowerTile;
(function (FlowerTile) {
    FlowerTile["SPRING"] = "spring";
    FlowerTile["SUMMER"] = "summer";
    FlowerTile["AUTUMN"] = "autumn";
    FlowerTile["WINTER"] = "winter";
    FlowerTile["PLUM"] = "plum";
    FlowerTile["ORCHID"] = "orchid";
    FlowerTile["CHRYSANTHEMUM"] = "chrysanthemum";
    FlowerTile["BAMBOO_FLOWER"] = "bamboo_flower";
})(FlowerTile || (FlowerTile = {}));
export var MeldType;
(function (MeldType) {
    MeldType["CHI"] = "chi";
    MeldType["PON"] = "pon";
    MeldType["KONG"] = "kong";
    MeldType["PAIR"] = "pair";
    MeldType["SPECIAL"] = "special"; // American Mahjong special combinations
})(MeldType || (MeldType = {}));
export var GamePhase;
(function (GamePhase) {
    GamePhase["DEALING"] = "dealing";
    GamePhase["PLAYING"] = "playing";
    GamePhase["CHARLESTON"] = "charleston";
    GamePhase["FINISHED"] = "finished";
})(GamePhase || (GamePhase = {}));
export var Wind;
(function (Wind) {
    Wind["EAST"] = "east";
    Wind["SOUTH"] = "south";
    Wind["WEST"] = "west";
    Wind["NORTH"] = "north";
})(Wind || (Wind = {}));
// ===== RIICHI SPECIFIC =====
export var RiichiYaku;
(function (RiichiYaku) {
    RiichiYaku["RIICHI"] = "riichi";
    RiichiYaku["TANYAO"] = "tanyao";
    RiichiYaku["PINFU"] = "pinfu";
    RiichiYaku["YAKUMAN"] = "yakuman";
    // ... many more
})(RiichiYaku || (RiichiYaku = {}));
// ===== TILE CREATION UTILITIES =====
export function createTile(suit, value, honor, flower) {
    return {
        id: `${suit}-${value || honor || flower}-${Math.random().toString(36).substr(2, 9)}`,
        suit,
        ...(value !== undefined && { value }),
        ...(honor !== undefined && { honor }),
        ...(flower !== undefined && { flower }),
        isJoker: suit === TileSuit.JOKERS
    };
}
export function createStandardTileSet(variant) {
    const tiles = [];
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
    constructor(variant, playerNames) {
        this.gameState = this.initializeGame(variant, playerNames);
    }
    initializeGame(variant, playerNames) {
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
    shuffleTiles(tiles) {
        const shuffled = [...tiles];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }
    dealInitialTiles() {
        // Implementation stub - deal starting hands based on variant
        const tilesPerPlayer = this.gameState.variant === MahjongVariant.AMERICAN ? 13 : 13;
        this.gameState.players.forEach(player => {
            player.hand.tiles = this.gameState.wallTiles.splice(0, tilesPerPlayer);
        });
        this.gameState.phase = GamePhase.PLAYING;
    }
    drawTile(playerId) {
        // Implementation stub
        if (this.gameState.wallTiles.length === 0)
            return null;
        return this.gameState.wallTiles.pop() || null;
    }
    discardTile(playerId, tileId) {
        // Implementation stub
        const player = this.gameState.players.find(p => p.id === playerId);
        if (!player)
            return false;
        const tileIndex = player.hand.tiles.findIndex(t => t.id === tileId);
        if (tileIndex === -1)
            return false;
        const [discardedTile] = player.hand.tiles.splice(tileIndex, 1);
        this.gameState.discardPile.push(discardedTile);
        return true;
    }
    canFormMeld(tiles, type) {
        // Implementation stub for meld validation
        if (type === MeldType.PAIR)
            return tiles.length === 2;
        if (type === MeldType.PON)
            return tiles.length === 3;
        if (type === MeldType.KONG)
            return tiles.length === 4;
        if (type === MeldType.CHI)
            return tiles.length === 3;
        return false;
    }
    evaluateHand(hand) {
        // Implementation stub for hand evaluation
        // This would contain the complex logic for each variant
        return { isWinning: false };
    }
    getGameState() {
        return { ...this.gameState };
    }
    exportGameState() {
        return JSON.stringify(this.gameState);
    }
    static importGameState(serializedState) {
        const gameState = JSON.parse(serializedState);
        const engine = Object.create(MahjongEngine.prototype);
        engine.gameState = gameState;
        return engine;
    }
}
// ===== HAND ANALYSIS UTILITIES =====
export function analyzeTileDistribution(hand) {
    const distribution = {};
    hand.tiles.forEach(tile => {
        const key = tile.suit;
        distribution[key] = (distribution[key] || 0) + 1;
    });
    return distribution;
}
export function findPotentialMelds(tiles) {
    // Implementation stub for finding possible melds
    return [];
}
export function calculateEfficiency(hand) {
    // Implementation stub for hand efficiency calculation
    // Returns number representing how close to winning (0-100)
    return 0;
}
// ===== SCORING UTILITIES =====
export function calculateAmericanScore(hand, card) {
    // Implementation stub for American Mahjong scoring
    return 0;
}
export function calculateRiichiScore(hand, gameContext) {
    // Implementation stub for Riichi scoring
    return {
        han: 0,
        fu: 0,
        yaku: [],
        points: 0
    };
}
export function calculateChineseScore(hand) {
    // Implementation stub for Chinese Classical scoring
    return 0;
}
//# sourceMappingURL=mahjong-engine.js.map