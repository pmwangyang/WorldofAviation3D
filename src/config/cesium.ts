import * as Cesium from 'cesium';

// 不再需要 Cesium Ion Token
// export const CesiumIonToken = ''; // 已移除

export const DEFAULT_CAMERA_POSITION = {
  longitude: 116.4,
  latitude: 39.9,
  height: 20000000,
};

export const AIRPORT_POSITIONS = [
  { name: 'Beijing', icao: 'ZBAA', longitude: 116.6031, latitude: 40.0799 },
  { name: 'Shanghai', icao: 'ZSPD', longitude: 121.8052, latitude: 31.1443 },
  { name: 'Hong Kong', icao: 'VHHH', longitude: 113.9148, latitude: 22.3080 },
  { name: 'Tokyo', icao: 'RJTT', longitude: 139.7798, latitude: 35.5494 },
  { name: 'Singapore', icao: 'WSSS', longitude: 103.9915, latitude: 1.3644 },
];

// 开源地图影像源配置
export const IMAGERY_PROVIDERS = {
  OPEN_STREET_MAP: {
    name: 'OpenStreetMap',
    url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    credit: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maximumLevel: 19,
  },
  STAMEN_TERRAIN: {
    name: 'Stamen Terrain',
    url: 'https://stamen-tiles.a.ssl.fastly.net/terrain/{z}/{x}/{y}.png',
    credit: 'Map tiles by <a href="http://stamen.com">Stamen Design</a>',
    maximumLevel: 18,
  },
  CARTODB_POSITRON: {
    name: 'CartoDB Positron',
    url: 'https://cartodb-basemaps-a.global.ssl.fastly.net/light_all/{z}/{x}/{y}.png',
    credit: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
    maximumLevel: 19,
  },
};

export default Cesium;
