# 3D Civil Aviation Information Platform - Component Library

## 1. Component Overview

This document describes all reusable components in the application, their usage, props, and examples.

## 2. Globe Components

### 2.1 CesiumViewer

Main 3D globe viewer container component.

**Location:** `src/components/globe/CesiumViewer.tsx`

**Props:**
```typescript
interface CesiumViewerProps {
  children?: React.ReactNode;
}
```

**Usage:**
```typescript
import { CesiumViewer } from '@/components/globe/CesiumViewer';
import { FlightLayer } from './FlightLayer';

const App = () => (
  <CesiumViewer>
    <FlightLayer />
  </CesiumViewer>
);
```

**Features:**
- Initializes CesiumJS viewer
- Provides globe context to children
- Configures base layer settings
- Manages viewer lifecycle

### 2.2 FlightLayer

Renders real-time flight positions on the globe.

**Location:** `src/components/globe/FlightLayer.tsx`

**Props:** None (uses hooks internally)

**Behavior:**
- Fetches flights using `useFlights()` hook
- Creates entity markers for each flight
- Updates positions based on `realTimeEnabled` setting
- Handles click events for flight selection
- Responds to `visibleLayers.flights` from store

**Example:**
```typescript
import { FlightLayer } from '@/components/globe/FlightLayer';

const GlobeView = () => (
  <CesiumViewer>
    <FlightLayer />
  </CesiumViewer>
);
```

**Styling:**
- Active flights: Cyan points (8px)
- Selected flight: Red points (12px) with white outline
- Billboard icons for aircraft model when zoomed in

### 2.3 AirportLayer

Displays airport markers on the globe.

**Location:** `src/components/globe/AirportLayer.tsx`

**Props:** None (uses hooks internally)

**Behavior:**
- Fetches airports using `useAirports()` hook
- Creates billboard markers for each airport
- Shows ICAO/IATA code labels based on zoom level
- Click to select and fly to airport

**Example:**
```typescript
import { AirportLayer } from '@/components/globe/AirportLayer';

const GlobeView = () => (
  <CesiumViewer>
    <AirportLayer />
  </CesiumViewer>
);
```

**Styling:**
- Airport markers: Yellow points (10px)
- Selected airport: Larger points (16px)
- Labels: White text with black outline

### 2.4 RouteLayer

Visualizes flight routes between airports.

**Location:** `src/components/globe/RouteLayer.tsx` (to be implemented)

**Props:**
```typescript
interface RouteLayerProps {
  showLabels?: boolean;
  lineColor?: string;
}
```

**Behavior:**
- Draws curved lines between origin and destination
- Animates along route based on flight progress
- Shows airline branding on routes

## 3. Flight Components

### 3.1 FlightList

Displays a scrollable list of flights with filtering.

**Location:** `src/components/flights/FlightList.tsx`

**Props:** None (uses store state)

**State:**
- Reads `flights`, `isLoading`, `error` from `useFlights()`
- Reads `selectedFlight`, `setSelectedFlight` from `useGlobeStore()`

**Features:**
- Shows flight count
- Displays loading/error states
- Click to select flight
- Visual indicator for selected flight

**Example:**
```typescript
import { FlightList } from '@/components/flights/FlightList';

const Sidebar = () => (
  <div className="sidebar">
    <FlightList />
  </div>
);
```

**Card Display:**
- Callsign (bold)
- Status badge with color coding
- Origin → Destination with times
- Aircraft type
- Progress percentage

### 3.2 FlightDetail

Shows detailed information for a selected flight.

**Location:** `src/components/flights/FlightDetail.tsx`

**Props:**
```typescript
interface FlightDetailProps {
  flightId: string;
  onClose?: () => void;
}
```

**Features:**
- Route visualization with times
- Aircraft information
- Real-time position data
- Progress tracking
- Close button handler

**Example:**
```typescript
import { FlightDetail } from '@/components/flights/FlightDetail';

const DetailPanel = ({ flightId }) => (
  <FlightDetail 
    flightId={flightId} 
    onClose={() => setSelectedFlight(null)} 
  />
);
```

**Sections:**
- Header with callsign and status
- Route information with times
- Statistics (distance, duration, progress)
- Aircraft details (type, speed, altitude, heading)

### 3.3 FlightSearch

Search and filter flights.

**Location:** `src/components/flights/FlightSearch.tsx` (to be implemented)

**Props:**
```typescript
interface FlightSearchProps {
  onSearch: (filters: FlightFilters) => void;
  initialFilters?: FlightFilters;
}
```

**Features:**
- Origin airport search
- Destination airport search
- Airline filter
- Status filter
- Date range picker

## 4. Airport Components

### 4.1 AirportCard

Displays airport information in card format.

**Location:** `src/components/airports/AirportCard.tsx`

**Props:**
```typescript
interface AirportCardProps {
  airport: Airport;
  onClick?: (airport: Airport) => void;
  isSelected?: boolean;
}
```

**Example:**
```typescript
import { AirportCard } from '@/components/airports/AirportCard';

const AirportItem = ({ airport }) => (
  <AirportCard 
    airport={airport}
    onClick={(apt) => flyToAirport(apt)}
    isSelected={selectedAirport?.id === apt.id}
  />
);
```

**Display:**
- Airport code (IATA/ICAO) - prominent
- Airport name
- City, Country
- Altitude
- Selection highlighting

### 4.2 AirportList

Scrollable list of airports.

**Location:** `src/components/airports/AirportList.tsx` (to be implemented)

**Props:** None (uses hooks internally)

**Features:**
- Virtualized list for performance
- Search functionality
- Click to fly to airport

### 4.3 AirportDetail

Detailed airport information view.

**Location:** `src/components/airports/AirportDetail.tsx` (to be implemented)

**Props:**
```typescript
interface AirportDetailProps {
  airportCode: string;
  onClose?: () => void;
}
```

## 5. Airline Components

### 5.1 AirlineCard

Displays airline information.

**Location:** `src/components/airlines/AirlineCard.tsx` (to be implemented)

**Props:**
```typescript
interface AirlineCardProps {
  airline: Airline;
  onClick?: (airline: Airline) => void;
}
```

### 5.2 AirlineProfile

Comprehensive airline information.

**Location:** `src/components/airlines/AirlineProfile.tsx` (to be implemented)

**Props:**
```typescript
interface AirlineProfileProps {
  airlineCode: string;
}
```

**Sections:**
- Basic information
- Fleet details
- Route statistics
- Recent flights

## 6. Chart Components

### 6.1 FlightStatistics

ECharts-based flight statistics visualization.

**Location:** `src/components/charts/FlightStatistics.tsx`

**Props:** None (uses hooks internally)

**Charts:**
- Flight status distribution (pie chart)
- Flights over time (line chart)
- Top routes (bar chart)

**Example:**
```typescript
import { FlightStatistics } from '@/components/charts/FlightStatistics';

const Dashboard = () => (
  <div className="statistics">
    <FlightStatistics />
  </div>
);
```

### 6.2 AirportNetwork

Visualizes airport connections as a network.

**Location:** `src/components/charts/AirportNetwork.tsx` (to be implemented)

**Props:**
```typescript
interface AirportNetworkProps {
  airportCode?: string;
  maxConnections?: number;
}
```

### 6.3 FlightTimeline

Time-based flight visualization.

**Location:** `src/components/charts/FlightTimeline.tsx` (to be implemented)

**Props:**
```typescript
interface FlightTimelineProps {
  flights: Flight[];
  timeRange: [number, number];
}
```

## 7. Common Components

### 7.1 Loading

Loading spinner component.

**Location:** `src/components/common/Loading.tsx` (to be implemented)

**Props:**
```typescript
interface LoadingProps {
  size?: 'small' | 'medium' | 'large';
  text?: string;
}
```

**Usage:**
```typescript
import { Loading } from '@/components/common/Loading';

<Loading size="medium" text="Loading flights..." />
```

### 7.2 Error

Error display component.

**Location:** `src/components/common/Error.tsx` (to be implemented)

**Props:**
```typescript
interface ErrorProps {
  message: string;
  onRetry?: () => void;
}
```

### 7.3 Button

Reusable button component.

**Location:** `src/components/common/Button.tsx` (to be implemented)

**Props:**
```typescript
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
}
```

**Variants:**
- `primary`: Blue background, white text
- `secondary`: Gray background, dark text
- `danger`: Red background, white text

### 7.4 Card

Generic card container.

**Location:** `src/components/common/Card.tsx` (to be implemented)

**Props:**
```typescript
interface CardProps {
  title?: string;
  footer?: React.ReactNode;
  padding?: boolean;
  children: React.ReactNode;
}
```

### 7.5 Modal

Modal dialog component.

**Location:** `src/components/common/Modal.tsx` (to be implemented)

**Props:**
```typescript
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}
```

### 7.6 Tooltip

Tooltip component for hover information.

**Location:** `src/components/common/Tooltip.tsx` (to be implemented)

**Props:**
```typescript
interface TooltipProps {
  content: string;
  position?: 'top' | 'bottom' | 'left' | 'right';
  children: React.ReactNode;
}
```

### 7.7 Badge

Status badge component.

**Location:** `src/components/common/Badge.tsx` (to be implemented)

**Props:**
```typescript
interface BadgeProps {
  variant?: 'success' | 'warning' | 'error' | 'info';
  children: React.ReactNode;
}
```

### 7.8 SearchInput

Search input with icon.

**Location:** `src/components/common/SearchInput.tsx` (to be implemented)

**Props:**
```typescript
interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  debounce?: number;
}
```

## 8. Layout Components

### 8.1 AppLayout

Main application layout wrapper.

**Location:** `src/components/layout/AppLayout.tsx` (to be implemented)

**Props:**
```typescript
interface AppLayoutProps {
  children: React.ReactNode;
}
```

**Structure:**
```
┌────────────────────────────────────────┐
│  Header (Logo, Nav, User)              │
├────────────────────────────────────────┤
│                                        │
│  Main Content                          │
│  ┌──────────────┬───────────────────┐  │
│  │              │                   │  │
│  │  Sidebar     │   Globe View      │  │
│  │              │                   │  │
│  │              │                   │  │
│  └──────────────┴───────────────────┘  │
│                                        │
├────────────────────────────────────────┤
│  Footer (Info, Links)                  │
└────────────────────────────────────────┘
```

### 8.2 Sidebar

Application sidebar container.

**Location:** `src/components/layout/Sidebar.tsx` (to be implemented)

**Props:**
```typescript
interface SidebarProps {
  collapsed?: boolean;
  onToggle?: () => void;
  children: React.ReactNode;
}
```

**Features:**
- Collapsible on mobile
- Tabbed sections
- Resizable width

### 8.3 Header

Application header/navigation.

**Location:** `src/components/layout/Header.tsx` (to be implemented)

**Props:**
```typescript
interface HeaderProps {
  title?: string;
  showBackButton?: boolean;
  onBack?: () => void;
  actions?: React.ReactNode;
}
```

### 8.4 GlobeView

Combined globe and controls layout.

**Location:** `src/components/layout/GlobeView.tsx` (to be implemented)

**Props:**
```typescript
interface GlobeViewProps {
  children?: React.ReactNode;
}
```

## 9. Hooks

### 9.1 useFlights

Fetches and manages flight data.

**Location:** `src/hooks/useFlights.ts`

**Returns:**
```typescript
{
  data: Flight[] | undefined;
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
}
```

**Usage:**
```typescript
const { data: flights, isLoading, error } = useFlights();
```

### 9.2 useFlightDetail

Fetches single flight details.

**Location:** `src/hooks/useFlights.ts`

**Parameters:**
```typescript
const { data: flight } = useFlightDetail('FD001');
```

### 9.3 useAirports

Fetches airport data.

**Location:** `src/hooks/useAirports.ts`

**Returns:**
```typescript
{
  data: Airport[] | undefined;
  isLoading: boolean;
  error: Error | null;
}
```

### 9.4 useAirportSearch

Searches airports by query.

**Location:** `src/hooks/useAirports.ts`

**Parameters:**
```typescript
const { data: airports } = useAirportSearch('Bei');
```

### 9.5 useCesiumAction

Provides Cesium interaction helpers.

**Location:** `src/hooks/useCesiumAction.ts`

**Returns:**
```typescript
{
  flyToAirport: (longitude: number, latitude: number) => void;
  flyToFlight: (longitude: number, latitude: number) => void;
  selectAirport: (airport: Airport | null) => void;
  selectFlight: (flight: Flight | null) => void;
}
```

**Usage:**
```typescript
const { flyToAirport } = useCesiumAction();
flyToAirport(116.4, 39.9);
```

## 10. Store Bindings

### 10.1 useGlobeStore

Manages globe view state.

**Location:** `src/stores/useGlobeStore.ts`

**State:**
```typescript
{
  viewMode: '3d' | '2d';
  selectedAirport: Airport | null;
  selectedFlight: Flight | null;
  cameraPosition: CameraPosition;
  visibleLayers: {
    flights: boolean;
    airports: boolean;
    routes: boolean;
    terrain: boolean;
  };
}
```

**Actions:**
- `setViewMode(mode)`
- `setSelectedAirport(airport)`
- `setSelectedFlight(flight)`
- `setCameraPosition(position)`
- `toggleLayer(layer)`

### 10.2 useFlightStore

Manages flight data and filters.

**Location:** `src/stores/useFlightStore.ts`

**State:**
```typescript
{
  flights: Flight[];
  filters: FlightFilters;
  isLoading: boolean;
  error: string | null;
  timeRange: [number, number];
  realTimeEnabled: boolean;
}
```

**Actions:**
- `setFlights(flights)`
- `setFilters(filters)`
- `clearFilters()`
- `setTimeRange(range)`
- `toggleRealTime()`

## 11. Utility Functions

### 11.1 coordinateTransform

Coordinate conversion utilities.

**Location:** `src/utils/coordinateTransform.ts`

**Functions:**
```typescript
calculateDistance(lat1, lon1, lat2, lon2): number
formatFlightTime(timestamp): string
formatDuration(startTime, endTime): string
calculateProgress(departureTime, arrivalTime): number
```

### 11.2 dataFormatters

Data formatting utilities.

**Location:** `src/utils/dataFormatters.ts`

**Functions:**
```typescript
formatAirportDisplay(airport): string
formatFlightDisplay(flight): string
formatAircraftType(aircraft): string
formatSpeed(speed): string
formatAltitude(altitude): string
formatDistance(distance): string
getStatusColor(status): string
getAirlineDisplayName(airline): string
```

## 12. Component Patterns

### 12.1 Controlled vs Uncontrolled

**Controlled:**
```typescript
interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
}
```

**Uncontrolled:**
```typescript
interface SearchInputProps {
  defaultValue?: string;
  onSearch?: (value: string) => void;
}
```

### 12.2 Compound Components

```typescript
// Parent component
const Tabs = ({ children }) => <div className="tabs">{children}</div>;

// Child components
Tabs.List = ({ children }) => <div className="tabs-list">{children}</div>;
Tabs.Tab = ({ label, isActive }) => <div className={`tab ${isActive ? 'active' : ''}`}>{label}</div>;
Tabs.Panel = ({ children }) => <div className="tabs-panel">{children}</div>;

// Usage
<Tabs>
  <Tabs.List>
    <Tabs.Tab label="Flights" isActive={true} />
    <Tabs.Tab label="Airports" />
  </Tabs.List>
  <Tabs.Panel>Content here</Tabs.Panel>
</Tabs>
```

### 12.3 Render Props

```typescript
interface DataListProps<T> {
  data: T[];
  renderItem: (item: T) => React.ReactNode;
  keyExtractor: (item: T) => string;
}

// Usage
<DataList
  data={flights}
  keyExtractor={(f) => f.id}
  renderItem={(flight) => <FlightCard flight={flight} />}
/>
```

## 13. Accessibility

### 13.1 ARIA Labels

```typescript
<button
  aria-label="Close flight details"
  onClick={onClose}
>
  ×
</button>
```

### 13.2 Keyboard Navigation

```typescript
const handleKeyDown = (e: KeyboardEvent) => {
  if (e.key === 'Enter' || e.key === ' ') {
    onSelect();
  }
  if (e.key === 'Escape') {
    onClose();
  }
};

<div
  role="button"
  tabIndex={0}
  onKeyDown={handleKeyDown}
>
  Content
</div>
```

### 13.3 Focus Management

```typescript
useEffect(() => {
  if (isOpen) {
    focusRef.current?.focus();
  }
}, [isOpen]);
```

## 14. Testing Components

### 14.1 Component Tests

```typescript
import { render, screen, fireEvent } from '@testing-library/react';
import { FlightCard } from './FlightCard';

describe('FlightCard', () => {
  const mockFlight = {
    id: '1',
    callsign: 'FD001',
    status: 'active',
  };

  it('renders flight callsign', () => {
    render(<FlightCard flight={mockFlight} />);
    expect(screen.getByText('FD001')).toBeInTheDocument();
  });

  it('calls onClick when clicked', () => {
    const onClick = jest.fn();
    render(<FlightCard flight={mockFlight} onClick={onClick} />);
    fireEvent.click(screen.getByText('FD001'));
    expect(onClick).toHaveBeenCalled();
  });
});
```

### 14.2 Hook Tests

```typescript
import { renderHook, waitFor } from '@testing-library/react';
import { useFlights } from './useFlights';

describe('useFlights', () => {
  it('returns flights data', async () => {
    const { result } = renderHook(() => useFlights());
    
    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });
    
    expect(result.current.data).toBeDefined();
  });
});
```

---

**Document Author**: AI Assistant  
**Last Updated**: 2024-01-01  
**Version**: 1.0.0
