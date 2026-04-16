import React, { useState } from 'react';
import { useGlobeStore } from '@/stores/useGlobeStore';

export const Toolbar: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const { viewMode, setViewMode, visibleLayers, toggleLayer } = useGlobeStore();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Searching for:', searchQuery);
  };

  return (
    <div className="toolbar">
      {/* 左侧 - Logo和视图切换 */}
      <div className="toolbar__left">
        <div className="logo">
          <div className="logo__icon">3D</div>
          <div className="logo__text">
            <span className="logo__title">AviationGlobe</span>
            <span className="logo__subtitle">Real-time Flight Tracker</span>
          </div>
        </div>

        <div className="view-switcher">
          <button
            className={`view-switcher__button ${viewMode === '3d' ? 'view-switcher__button--active' : ''}`}
            onClick={() => setViewMode('3d')}
          >
            3D View
          </button>
          <button
            className={`view-switcher__button ${viewMode === '2d' ? 'view-switcher__button--active' : ''}`}
            onClick={() => setViewMode('2d')}
          >
            2D View
          </button>
        </div>
      </div>

      {/* 中间 - 搜索框 */}
      <div className="toolbar__center">
        <form className="search-box" onSubmit={handleSearch}>
          <span className="search-box__icon">🔍</span>
          <input
            type="text"
            className="search-box__input"
            placeholder="Search flights, airports, or airlines..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </form>
      </div>

      {/* 右侧 - 控制按钮 */}
      <div className="toolbar__right">
        <button
          className={`toolbar-button ${visibleLayers.flights ? 'toolbar-button--active' : ''}`}
          onClick={() => toggleLayer('flights')}
          title="Toggle Flights"
        >
          <span className="toolbar-button__icon">✈️</span>
          <span>Flights</span>
        </button>

        <button
          className={`toolbar-button ${visibleLayers.airports ? 'toolbar-button--active' : ''}`}
          onClick={() => toggleLayer('airports')}
          title="Toggle Airports"
        >
          <span className="toolbar-button__icon">🏢</span>
          <span>Airports</span>
        </button>

        <button
          className={`toolbar-button ${visibleLayers.routes ? 'toolbar-button--active' : ''}`}
          onClick={() => toggleLayer('routes')}
          title="Toggle Routes"
        >
          <span className="toolbar-button__icon">🛤️</span>
          <span>Routes</span>
        </button>

        <button
          className={`toolbar-button ${visibleLayers.terrain ? 'toolbar-button--active' : ''}`}
          onClick={() => toggleLayer('terrain')}
          title="Toggle Terrain"
        >
          <span className="toolbar-button__icon">🏔️</span>
          <span>Terrain</span>
        </button>
      </div>
    </div>
  );
};

export default Toolbar;
