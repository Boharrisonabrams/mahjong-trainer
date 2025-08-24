# 🀄 Mahjong Trainer

A comprehensive web application for learning and practicing different variants of Mahjong, with AI opponents and multiplayer functionality.

## 🎯 Vision

**Mahjong Trainer** aims to be the go-to platform for anyone wanting to learn or improve their Mahjong skills across different variants. With a focus on **American Mahjong** but also supporting Japanese Riichi and Chinese Classical variants, the application provides:

- 📚 **Interactive tutorials** for learning rules and strategies
- 🤖 **AI opponents** with configurable difficulty levels
- 👥 **Real-time multiplayer** games with friends and other players
- 📊 **Progress tracking** and detailed statistics
- 🏆 **Leaderboards** and achievement systems
- 🎯 **Hand recognition drills** for improving pattern recognition

## 🏗️ Architecture

This project uses a **monorepo structure** with npm workspaces:

```
mahjong-trainer/
├── client/          # React frontend (Vite + TypeScript)
├── server/          # Node.js/Express API backend
├── shared/          # Shared game logic and types
├── infra/           # Docker, CI/CD, deployment configs
├── docs/            # Documentation and design assets
└── package.json     # Root workspace configuration
```

### Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Backend**: Node.js + Express + TypeScript  
- **Database**: PostgreSQL with Prisma ORM
- **Real-time**: Socket.io for multiplayer
- **Testing**: Jest + React Testing Library
- **Build**: TypeScript + ESBuild (via Vite)
- **Deployment**: GitHub Actions + Docker

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm 9+
- Git 2.50+
- Docker (optional, for database)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/boharrisonabrams/mahjong-trainer.git
   cd mahjong-trainer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Build shared package**
   ```bash
   npm run build:shared
   ```

### Development

#### Start both client and server
```bash
npm run dev
```

#### Start individually
```bash
# Backend API (http://localhost:3001)
npm run dev:server

# Frontend app (http://localhost:3000) 
npm run dev:client
```

#### Other commands
```bash
# Run tests across all workspaces
npm run test

# Type checking
npm run typecheck

# Linting
npm run lint
npm run lint:fix

# Build for production
npm run build
```

## 🀄 Mahjong Variants

### Primary Focus: American Mahjong
- **Official NMJL card patterns** for current year
- **Charleston passing** mechanics
- **Joker usage** and substitution rules
- **Exposure vs. concealed** hand strategies

### Also Supported:
- **Japanese Riichi Mahjong**: Traditional 4-player game with complex scoring
- **Chinese Classical**: Original variant with flower tiles

## 📚 Features Roadmap

### Phase 1: Foundation ✅
- [x] Project scaffold and monorepo setup
- [x] Basic React frontend with health check
- [x] Express backend with API structure  
- [x] Shared game engine types and stubs
- [x] Development workflow and build system

### Phase 2: Core Game Engine 🔄
- [ ] Complete American Mahjong tile and rule implementation
- [ ] Hand evaluation and pattern matching
- [ ] Game state management and turn logic
- [ ] Basic single-player vs AI

### Phase 3: User Interface 🔄  
- [ ] Interactive game board and tile rendering
- [ ] Drag-and-drop tile interaction
- [ ] Hand organization and meld display
- [ ] Tutorial system and rule explanations

### Phase 4: Multiplayer & Real-time 🔄
- [ ] Socket.io integration for real-time games
- [ ] Game rooms and matchmaking
- [ ] Chat and spectator modes
- [ ] Reconnection handling

### Phase 5: AI & Training 🔄
- [ ] AI opponent implementation with TensorFlow.js
- [ ] Difficulty levels and playing styles
- [ ] Hand analysis and suggestion system
- [ ] Practice drills and challenges

### Phase 6: Users & Progress 🔄
- [ ] User authentication and profiles
- [ ] Game history and statistics tracking
- [ ] Achievement system and badges  
- [ ] Leaderboards and rankings

### Phase 7: Polish & Deploy 🔄
- [ ] Mobile-responsive design
- [ ] Performance optimization
- [ ] Production deployment pipeline
- [ ] Analytics and monitoring

## 🧪 Testing

```bash
# Run all tests
npm run test

# Test specific workspace
npm run test:server
npm run test:client  
npm run test:shared

# Watch mode during development
npm run test:watch
```

## 🔧 Development Guidelines

### Code Style
- **TypeScript** for type safety
- **ESLint + Prettier** for consistent formatting
- **Conventional commits** for clear git history

### Branch Naming
- `feature/feature-name` - New features
- `fix/issue-description` - Bug fixes  
- `docs/update-description` - Documentation
- `refactor/component-name` - Code improvements

### Pull Request Process
1. Create feature branch from `main`
2. Implement changes with tests
3. Run `npm run lint && npm run test`
4. Submit PR with clear description
5. Address review feedback
6. Squash and merge when approved

## 📖 API Documentation

### Health Check
```
GET /api/health
```
Returns server status and version info.

### Game Management (Planned)
```
POST /api/games        # Create new game
GET /api/games/:id     # Get game state  
POST /api/games/:id/join   # Join game
POST /api/games/:id/move   # Make move
```

### WebSocket Events (Planned)
```
game:created    # New game started
game:joined     # Player joined
game:move       # Player made move
game:ended      # Game finished
```

## 🤝 Contributing

We welcome contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

### Ways to Contribute
- 🐛 **Report bugs** and suggest features
- 📝 **Improve documentation** and tutorials
- 🎨 **Design UI/UX** improvements  
- 🔧 **Implement features** from the roadmap
- 🧪 **Add tests** and improve coverage
- 🌐 **Localization** for different languages

## 📄 License

This project is licensed under the MIT License - see [LICENSE](LICENSE) for details.

## 🙏 Acknowledgments

- **National Mah Jongg League** for American Mahjong rules
- **Riichi Mahjong** community for variant documentation
- **Open source contributors** who make projects like this possible

---

**Happy Mahjong playing!** 🀄✨
