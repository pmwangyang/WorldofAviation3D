# 3D Civil Aviation Information Platform - Project Structure

## Directory Tree

```
3DWorldofAviation/
│
├── 📁 src/                              # Source code
│   │
│   ├── 📁 components/                   # React components
│   │   ├── 📁 globe/                   # 3D Globe components
│   │   │   ├── CesiumViewer.tsx       # Main globe container
│   │   │   ├── FlightLayer.tsx        # Flight markers layer
│   │   │   └── AirportLayer.tsx       # Airport markers layer
│   │   │
│   │   ├── 📁 flights/                # Flight-related components
│   │   │   ├── FlightList.tsx         # Flight list view
│   │   │   └── FlightDetail.tsx        # Flight detail panel
│   │   │
│   │   ├── 📁 airports/               # Airport components
│   │   │   └── AirportCard.tsx         # Airport card display
│   │   │
│   │   ├── 📁 charts/                 # Data visualization
│   │   │   └── FlightStatistics.tsx    # Statistics charts
│   │   │
│   │   ├── 📁 common/                  # Shared components
│   │   └── 📁 layout/                  # Layout components
│   │
│   ├── 📁 services/                    # Business logic layer
│   │   ├── 📁 api/                    # API services
│   │   │   └── flightApi.ts           # Flight API client
│   │   └── 📁 cesium/                  # Cesium utilities
│   │
│   ├── 📁 stores/                      # State management
│   │   ├── useGlobeStore.ts          # Globe view state
│   │   └── useFlightStore.ts          # Flight data state
│   │
│   ├── 📁 hooks/                       # Custom React hooks
│   │   ├── useFlights.ts             # Flight data hook
│   │   ├── useAirports.ts            # Airport data hook
│   │   └── useCesiumAction.ts        # Cesium action hooks
│   │
│   ├── 📁 utils/                       # Utility functions
│   │   ├── coordinateTransform.ts     # Coordinate conversion
│   │   └── dataFormatters.ts         # Data formatting
│   │
│   ├── 📁 types/                       # TypeScript definitions
│   │   └── index.ts                  # Core type definitions
│   │
│   ├── 📁 styles/                      # Styling
│   │   └── global.css                # Global styles
│   │
│   ├── 📁 assets/                      # Static assets
│   │
│   ├── App.tsx                        # Main app component
│   └── main.tsx                        # Application entry point
│
├── 📁 docs/                             # Documentation
│   ├── ARCHITECTURE.md                # Technical architecture
│   ├── DEVELOPMENT_GUIDE.md           # Development guide
│   ├── COMPONENTS.md                 # Component library
│   ├── API_SPEC.md                   # API specification
│   └── PROJECT_STRUCTURE.md          # This file
│
├── 📁 public/                          # Public assets
│
├── 📄 .env.example                    # Environment variables template
├── 📄 .gitignore                     # Git ignore rules
├── 📄 package.json                    # Dependencies
├── 📄 tsconfig.json                   # TypeScript config
├── 📄 vite.config.ts                 # Vite config
├── 📄 README.md                       # Project readme
│
└── 📁 .vscode/                        # VS Code settings
    └── settings.json                  # Editor settings
```

## File Count Summary

| Category | Files | Description |
|----------|-------|-------------|
| Components | 7 | Globe, Flight, Airport, Chart components |
| Services | 1 | API service layer |
| Stores | 2 | State management |
| Hooks | 3 | Custom React hooks |
| Utils | 2 | Utility functions |
| Types | 1 | TypeScript definitions |
| Config | 3 | Build and TypeScript configs |
| Docs | 4 | Architecture, guides, specs |
| **Total** | **30+** | Complete project structure |

## Key Files Overview

### Entry Point
- `src/main.tsx` - React app initialization
- `src/App.tsx` - Root component

### Component Architecture
```
App
└── GlobeContainer
    ├── CesiumViewer
    │   ├── FlightLayer
    │   └── AirportLayer
    └── Sidebar
        ├── FlightList
        │   └── FlightCard (×n)
        ├── AirportList
        │   └── AirportCard (×n)
        └── FlightStatistics
            └── ECharts
```

### State Flow
```
API Services
    ↓
React Query (Server State)
    ↓
Stores (Client State)
    ↓
Components (UI)
```

## Module Dependencies

```
┌─────────────────────────────────────────────┐
│                  App.tsx                     │
│                  (Main Entry)                │
└──────────────────────┬──────────────────────┘
                       │
       ┌───────────────┼───────────────┐
       ▼               ▼               ▼
┌─────────────┐ ┌─────────────┐ ┌─────────────┐
│ GlobeContainer│ │  Sidebar    │ │   Charts    │
└──────┬──────┘ └──────┬──────┘ └──────┬──────┘
       │                │                │
       ▼                ▼                ▼
┌─────────────────────────────────────────────────┐
│                 CesiumViewer                     │
│         (CesiumJS via Resium)                   │
└─────────────────────────────────────────────────┘
       │                │                │
       ▼                ▼                ▼
┌─────────────┐ ┌─────────────┐ ┌─────────────┐
│FlightLayer  │ │AirportLayer │ │FlightStats  │
└──────┬──────┘ └──────┬──────┘ └──────┬──────┘
       │                │                │
       ▼                ▼                ▼
┌─────────────────────────────────────────────────┐
│          React Query (Server State)              │
│              useFlights, useAirports             │
└─────────────────────────────────────────────────┘
       │                │                │
       ▼                ▼                ▼
┌─────────────────────────────────────────────────┐
│            Zustand Stores                        │
│        useGlobeStore, useFlightStore            │
└─────────────────────────────────────────────────┘
```

## Development Workflow

1. **Clone & Install**
   ```bash
   git clone <repo>
   npm install
   ```

2. **Development**
   ```bash
   npm run dev
   ```

3. **Code Quality**
   ```bash
   npm run lint
   npm run typecheck
   npm test
   ```

4. **Build & Deploy**
   ```bash
   npm run build
   npm run preview
   ```

## Extension Points

The architecture supports easy extension:

### Adding New Components
1. Create component in `src/components/{module}/`
2. Add TypeScript types to `src/types/index.ts`
3. Export from parent component

### Adding New Features
1. Add API endpoint in `src/services/api/`
2. Create custom hook in `src/hooks/`
3. Update store if needed in `src/stores/`
4. Add component in `src/components/`

### Adding New Visualizations
1. Create chart component in `src/components/charts/`
2. Use ECharts or other visualization library
3. Fetch data using existing hooks

## Best Practices

✅ **Follow Component Structure**
- Props interface at top
- Hooks first
- Handlers next
- Render last

✅ **Use TypeScript**
- Explicit types everywhere
- Avoid `any`
- Use interfaces for objects

✅ **State Management**
- React Query for server data
- Zustand for client state
- Avoid prop drilling

✅ **Performance**
- Memoize expensive computations
- Lazy load heavy components
- Virtualize long lists

✅ **Accessibility**
- ARIA labels
- Keyboard navigation
- Focus management

---

**Document Version**: 1.0.0  
**Last Updated**: 2024-01-01
