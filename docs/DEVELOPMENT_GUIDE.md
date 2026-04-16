# 3D Civil Aviation Information Platform - Development Guide

## 1. Getting Started

### 1.1 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: v18.0 or higher
- **npm**: v9.0 or higher (comes with Node.js)
- **Git**: For version control
- **Code Editor**: VS Code recommended

### 1.2 Installation

```bash
# Clone the repository
git clone https://github.com/your-repo/3DWorldofAviation.git

# Navigate to project directory
cd 3DWorldofAviation

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:3000`.

### 1.3 Project Structure Overview

```
3DWorldofAviation/
├── src/                    # Source code
│   ├── components/         # React components
│   ├── services/           # API services
│   ├── stores/             # State management
│   ├── hooks/              # Custom hooks
│   ├── utils/              # Utility functions
│   ├── types/              # TypeScript definitions
│   └── styles/             # Global styles
├── public/                 # Static assets
├── docs/                   # Documentation
├── package.json            # Dependencies
├── tsconfig.json          # TypeScript config
└── vite.config.ts         # Vite configuration
```

## 2. Development Workflow

### 2.1 Branch Strategy

```
main                    # Production-ready code
├── develop             # Development branch
│   ├── feature-*       # Feature branches
│   ├── bugfix-*        # Bug fix branches
│   └── hotfix-*        # Emergency fixes
```

**Creating a Feature Branch:**
```bash
git checkout develop
git pull origin develop
git checkout -b feature/add-flight-history
```

### 2.2 Code Review Process

1. **Self-Review**: Check code before committing
2. **Linting**: Run `npm run lint`
3. **Type Check**: Run `npm run typecheck`
4. **Pull Request**: Create PR with description
5. **Review**: At least one approval required
6. **Merge**: Squash and merge to develop

### 2.3 Commit Message Convention

Follow Angular Commit Message format:

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Formatting
- `refactor`: Refactoring
- `test`: Testing
- `chore`: Maintenance

**Examples:**
```bash
git commit -m "feat(flights): add real-time flight tracking"
git commit -m "fix(airports): resolve airport search timeout"
git commit -m "docs(api): update API documentation"
```

## 3. Coding Standards

### 3.1 TypeScript Guidelines

**Always Use Explicit Types:**
```typescript
// Bad
const handleFlight = (flight) => {
  return flight.callsign;
};

// Good
const handleFlight = (flight: Flight): string => {
  return flight.callsign;
};
```

**Use Interface for Objects:**
```typescript
// Prefer interfaces for object shapes
interface FlightCardProps {
  flight: Flight;
  isSelected: boolean;
  onSelect: (flight: Flight) => void;
}

// Use type for unions and computed types
type FlightStatus = 'scheduled' | 'active' | 'landed' | 'cancelled';
```

**Avoid `any` Type:**
```typescript
// Bad
const processData = (data: any) => {
  return data.value;
};

// Good
const processData = (data: DataType) => {
  return data.value;
};
```

### 3.2 React Component Guidelines

**Component Structure:**
```typescript
import React from 'react';
import type { FC } from 'react';
import { useFlightStore } from '@/stores/useFlightStore';
import { formatFlightTime } from '@/utils/coordinateTransform';
import clsx from 'clsx';
import styles from './FlightCard.module.css';

interface FlightCardProps {
  flight: Flight;
  onClick?: () => void;
}

export const FlightCard: FC<FlightCardProps> = ({ flight, onClick }) => {
  // Hooks first
  const { selectedFlight } = useFlightStore();
  const isSelected = selectedFlight?.id === flight.id;
  
  // Handlers
  const handleClick = () => {
    onClick?.();
  };
  
  // Early returns for loading/error states
  if (!flight) return null;
  
  // Render
  return (
    <div
      className={clsx(styles.card, { [styles.selected]: isSelected })}
      onClick={handleClick}
    >
      <div className={styles.header}>
        <span className={styles.callsign}>{flight.callsign}</span>
      </div>
      {/* More content */}
    </div>
  );
};

export default FlightCard;
```

**Naming Conventions:**
- Components: PascalCase (`FlightList.tsx`)
- Functions: camelCase (`useFlights.ts`)
- Hooks: camelCase with `use` prefix (`useFlights`)
- Constants: UPPER_SNAKE_CASE
- Files: kebab-case (`flight-list.tsx`)

### 3.3 File Organization

**Import Order:**
```typescript
// 1. React and framework imports
import React, { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';

// 2. Third-party libraries
import clsx from 'clsx';
import dayjs from 'dayjs';

// 3. Internal modules
import { flightApi } from '@/services/api/flightApi';
import { useFlightStore } from '@/stores/useFlightStore';
import { formatFlightTime } from '@/utils/coordinateTransform';

// 4. Types
import type { Flight, FlightFilters } from '@/types';

// 5. Components
import { FlightDetail } from './FlightDetail';

// 6. Styles
import './FlightList.css';
```

### 3.4 State Management Rules

**Server State (React Query):**
```typescript
// Use for: API data, caching, sync
const { data, isLoading, error } = useQuery({
  queryKey: ['flights'],
  queryFn: flightApi.getFlights,
  staleTime: 10000,
});
```

**Client State (Zustand):**
```typescript
// Use for: UI state, user preferences
const { selectedFlight, setSelectedFlight } = useGlobeStore();

// Avoid: Prop drilling for deep state
// Prefer: Context or Zustand for shared state
```

### 3.5 Performance Best Practices

**Memoization:**
```typescript
// Use React.memo for expensive components
export const FlightMarker = React.memo(({ flight }) => {
  return <Entity position={flight.position} />;
});

// Use useMemo for computed values
const sortedFlights = useMemo(() => {
  return flights.sort((a, b) => a.departureTime - b.departureTime);
}, [flights]);

// Use useCallback for event handlers
const handleFlightClick = useCallback((flightId: string) => {
  setSelectedFlight(flightId);
}, [setSelectedFlight]);
```

**Lazy Loading:**
```typescript
// Lazy load heavy components
const FlightDetail = lazy(() => import('./FlightDetail'));

// In JSX
<Suspense fallback={<Loading />}>
  <FlightDetail flightId={id} />
</Suspense>
```

**List Virtualization:**
```typescript
// For large lists (>100 items)
import { useVirtualizer } from '@tanstack/react-virtual';

const virtualizer = useVirtualizer({
  count: flights.length,
  getScrollElement: () => parentRef.current,
  estimateSize: () => 80,
});
```

## 4. Git Workflow

### 4.1 Daily Development

```bash
# Start your day
git checkout develop
git pull origin develop

# Create feature branch
git checkout -b feature/my-feature

# Work on feature
# ... make changes ...

# Commit your work
git add .
git commit -m "feat(scope): add new feature"

# Push to remote
git push origin feature/my-feature
```

### 4.2 Handling Merge Conflicts

```bash
# Update your branch
git checkout develop
git pull origin develop

# Switch to feature branch
git checkout feature/my-feature

# Rebase onto develop
git rebase develop

# Resolve conflicts in each file
# ... edit conflicted files ...

# Continue rebase
git rebase --continue

# Force push (after rebase)
git push --force-with-lease origin feature/my-feature
```

### 4.3 Code Review Checklist

Before requesting review, ensure:

- [ ] Code follows style guidelines
- [ ] All tests pass
- [ ] TypeScript compiles without errors
- [ ] Linting passes
- [ ] No console.log or debug code
- [ ] Component properly documented
- [ ] Edge cases handled
- [ ] Performance considerations addressed

## 5. Testing Guidelines

### 5.1 Unit Testing

**Testing Hooks:**
```typescript
import { renderHook, act, waitFor } from '@testing-library/react';
import { useFlights } from './useFlights';

describe('useFlights', () => {
  it('should fetch flights successfully', async () => {
    const { result } = renderHook(() => useFlights());
    
    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });
    
    expect(result.current.data).toBeDefined();
  });
});
```

**Testing Components:**
```typescript
import { render, screen, fireEvent } from '@testing-library/react';
import { FlightCard } from './FlightCard';

describe('FlightCard', () => {
  const mockFlight: Flight = {
    id: '1',
    callsign: 'FD001',
    origin: { iata: 'PEK', name: 'Beijing' },
    destination: { iata: 'LAX', name: 'Los Angeles' },
    status: 'active',
  };
  
  it('should display flight information', () => {
    render(<FlightCard flight={mockFlight} />);
    
    expect(screen.getByText('FD001')).toBeInTheDocument();
    expect(screen.getByText('PEK')).toBeInTheDocument();
  });
});
```

### 5.2 Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run specific test file
npm test -- FlightCard.test.tsx

# Run tests with coverage
npm test -- --coverage
```

### 5.3 Test Coverage Requirements

- **Components**: Minimum 80% coverage
- **Hooks**: Minimum 90% coverage
- **Utils**: Minimum 90% coverage
- **Services**: Minimum 80% coverage

## 6. Debugging

### 6.1 React Developer Tools

Install React DevTools browser extension:
- [Chrome](https://chrome.google.com/webstore)
- [Firefox](https://addons.mozilla.org)

**Features:**
- Inspect component tree
- View component props and state
- Profile performance
- Debug hooks

### 6.2 Cesium Debugging

**Enable Cesium Inspector:**
```typescript
<Viewer
  timeline={false}
  baseLayerPicker={false}
  // Cesium inspector will be available
/>
```

**Common Cesium Issues:**
```typescript
// Entity not visible? Check:
// 1. Position coordinates
viewer.entities.add({
  position: Cartesian3.fromDegrees(longitude, latitude, altitude),
});

// 2. Entity properties
console.log(entity.position.getValue(Cesium.JulianDate.now()));

// 3. Camera location
console.log(viewer.camera.position);
```

### 6.3 Console Logging

**Development Logging:**
```typescript
// Use debug module for conditional logging
import debug from 'debug';

const log = debug('app:flights');

log('Fetching flights', filters);
log('Flights loaded', flights);
```

**Production Logging:**
```typescript
// Use proper logging service
import { logger } from '@/services/logger';

try {
  await fetchFlights();
} catch (error) {
  logger.error('Failed to fetch flights', { error, filters });
}
```

## 7. Build and Deployment

### 7.1 Development Build

```bash
npm run dev
```

Starts Vite dev server with:
- Hot Module Replacement (HMR)
- Fast Refresh
- Source maps

### 7.2 Production Build

```bash
npm run build
```

Builds optimized bundle:
- Minification
- Tree shaking
- Code splitting
- Asset optimization

Output in `dist/` directory.

### 7.3 Environment Variables

Create `.env` files:

**`.env.development`:**
```
VITE_API_BASE_URL=http://localhost:4000/api
VITE_ENABLE_DEBUG=true
```

**`.env.production`:**
```
VITE_API_BASE_URL=https://api.example.com
VITE_ENABLE_DEBUG=false
```

**Access in code:**
```typescript
const apiUrl = import.meta.env.VITE_API_BASE_URL;
```

### 7.4 Deployment Checklist

Before deploying to production:

- [ ] Run `npm run build`
- [ ] Test production build locally: `npm run preview`
- [ ] Check all environment variables set
- [ ] Verify API endpoints correct
- [ ] Check browser console for errors
- [ ] Test on multiple browsers
- [ ] Verify Cesium assets loading
- [ ] Check mobile responsiveness
- [ ] Review bundle size
- [ ] Enable Gzip compression
- [ ] Set up CDN (optional)
- [ ] Configure caching headers
- [ ] Set up monitoring (Sentry)
- [ ] Create rollback plan

## 8. Code Quality

### 8.1 Linting

```bash
# Run linter
npm run lint

# Fix auto-fixable issues
npm run lint -- --fix
```

**ESLint Configuration:**
```json
{
  "extends": [
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended",
    "plugin:react/recommended"
  ],
  "rules": {
    "@typescript-eslint/no-unused-vars": "error",
    "react/react-in-jsx-scope": "off"
  }
}
```

### 8.2 Formatting

**Prettier Configuration:**
```json
{
  "semi": true,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "es5",
  "printWidth": 100,
  "bracketSpacing": true
}
```

**VS Code Settings (`.vscode/settings.json`):**
```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  }
}
```

### 8.3 Type Checking

```bash
# Run TypeScript compiler
npm run typecheck

# With strict mode
npx tsc --noEmit --strict
```

### 8.4 Pre-commit Hooks

**Using Husky:**
```bash
# Install Husky
npm install husky --save-dev

# Initialize
npx husky install

# Add pre-commit hook
npx husky add .husky/pre-commit "npm run lint && npm run typecheck"
```

## 9. Performance Optimization

### 9.1 Bundle Analysis

```bash
# Analyze bundle size
npm run build
npx vite-bundle-visualizer
```

### 9.2 Code Splitting

**Route-based Splitting:**
```typescript
const FlightDetail = lazy(() => import('./FlightDetail'));
const AirportList = lazy(() => import('./AirportList'));

<Suspense fallback={<Loading />}>
  <Routes>
    <Route path="/flights/:id" element={<FlightDetail />} />
    <Route path="/airports" element={<AirportList />} />
  </Routes>
</Suspense>
```

**Component Splitting:**
```typescript
const HeavyChart = lazy(() => import('./HeavyChart'));

{showChart && (
  <Suspense fallback={<ChartSkeleton />}>
    <HeavyChart data={data} />
  </Suspense>
)}
```

### 9.3 Image Optimization

```typescript
// Use responsive images
const AirportImage = ({ airport }) => (
  <img
    src={airport.logo}
    srcSet={`${airport.logoSmall} 300w, ${airport.logo} 600w`}
    sizes="(max-width: 600px) 300px, 600px"
    alt={airport.name}
    loading="lazy"
  />
);
```

### 9.4 Cesium Optimization

**Disable Unused Features:**
```typescript
<Viewer
  timeline={false}
  animation={false}
  fullscreenButton={false}
  vrButton={false}
  geocoder={false}
  homeButton={true}
  skyBox={false}
  skyAtmosphere={false}
  infoBox={false}
  selectionIndicator={false}
/>
```

**Reduce Terrain Detail:**
```typescript
const viewer = new Viewer('cesiumContainer', {
  terrainProvider: isMobile ? null : createWorldTerrain(),
});
```

## 10. Common Issues and Solutions

### 10.1 Cesium Token Error

**Issue:** Cesium ion asset loading fails

**Solution:**
```typescript
import Ion from 'cesium';
Ion.defaultAccessToken = 'your-token-here';
```

### 10.2 React State Not Updating

**Issue:** State updates not reflecting in UI

**Solution:**
```typescript
// Ensure using functional updates
setFlights(prevFlights => [...prevFlights, newFlight]);

// Use useEffect for side effects
useEffect(() => {
  document.title = `${flights.length} Flights`;
}, [flights.length]);
```

### 10.3 TypeScript Import Errors

**Issue:** Cannot find module '@/types'

**Solution:**
```typescript
// tsconfig.json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  }
}

// vite.config.ts
export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  }
});
```

### 10.4 Cesium Entity Not Visible

**Issue:** Added entity doesn't appear on globe

**Solution:**
```typescript
// Check coordinate order (lon, lat, alt)
const position = Cartesian3.fromDegrees(longitude, latitude, altitude);

// Check entity properties
const entity = viewer.entities.add({
  position: position,
  point: {
    pixelSize: 10,
    color: Color.RED,
  },
});

// Verify entity was added
console.log(viewer.entities.length);
```

### 10.5 Memory Leaks

**Issue:** Application slows down over time

**Solution:**
```typescript
// Clean up subscriptions
useEffect(() => {
  const subscription = dataSource.entities.values.subscribe();
  
  return () => {
    subscription.unsubscribe();
    viewer.entities.removeAll();
  };
}, []);

// Remove event listeners
useEffect(() => {
  const handler = () => console.log('resize');
  window.addEventListener('resize', handler);
  
  return () => window.removeEventListener('resize', handler);
}, []);
```

## 11. Documentation

### 11.1 Component Documentation

**Use JSDoc Comments:**
```typescript
/**
 * FlightCard displays flight information in a card format.
 * 
 * @component
 * @example
 * ```tsx
 * const flight = { id: '1', callsign: 'FD001' };
 * <FlightCard flight={flight} onClick={() => {}} />
 * ```
 */
export const FlightCard: FC<FlightCardProps> = ({ flight, onClick }) => {
  // ...
};
```

### 11.2 README Updates

When adding new features, update README:
- Installation steps
- Usage examples
- API documentation
- Known issues

### 11.3 Changelog

Maintain `CHANGELOG.md`:
```markdown
## [1.0.0] - 2024-01-01

### Added
- Initial project setup
- 3D globe with CesiumJS
- Flight tracking components

### Changed
- Updated dependencies

### Fixed
- Resolved memory leak in FlightLayer
```

## 12. Resources

### 12.1 Learning Resources

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [CesiumJS Tutorials](https://cesium.com/docs/tutorials/)
- [TanStack Query](https://tanstack.com/query)
- [Zustand Documentation](https://github.com/pmndrs/zustand)

### 12.2 Tools

- [VS Code](https://code.visualstudio.com/)
- [Chrome DevTools](https://developer.chrome.com/docs/devtools/)
- [React DevTools](https://react.dev/learn/react-developer-tools)
- [Cesium Inspector](https://cesium.com/docs/tutorials/cesium inspector/)

### 12.3 Code Generation

**GitHub Copilot Prompts:**
```
// Create a flight card component with:
// - Callsign display
// - Origin and destination
// - Status badge
// - Click handler
```

**ChatGPT Prompts:**
```
Create a React component for displaying a list of airports.
Requirements:
- Search functionality
- Filter by country
- Click to select
- Responsive design
```

## 13. Troubleshooting

### 13.1 Build Failures

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install

# Clear Vite cache
rm -rf node_modules/.vite
npm run dev
```

### 13.2 Port Already in Use

```bash
# Find process using port 3000
netstat -ano | findstr :3000

# Kill process
taskkill /PID <process_id> /F

# Or use different port
npm run dev -- --port 3001
```

### 13.3 Cesium Assets Not Loading

```bash
# Check network tab for 404 errors
# Verify Cesium ion token is valid
# Check CORS configuration on server
```

---

**Document Author**: AI Assistant  
**Last Updated**: 2024-01-01  
**Version**: 1.0.0
