import { CesiumViewer } from '@/components/globe/CesiumViewer';
import { FlightLayer } from '@/components/globe/FlightLayer';
import { AirportLayer } from '@/components/globe/AirportLayer';
import { AirportDetail } from '@/components/airports/AirportDetail';
import { OfflineIndicator } from '@/components/overlay/OfflineIndicator';
import { Sidebar } from '@/components/sidebar/Sidebar';

function App() {
  return (
    <div className="app">
      <div className="globe-container">
        <CesiumViewer>
          <FlightLayer />
          <AirportLayer />
        </CesiumViewer>
        
        {/* 离线状态指示器 */}
        <OfflineIndicator />
        
        {/* 机场详情面板 */}
        <AirportDetail />
      </div>
      
      <div className="sidebar-container">
        <Sidebar />
      </div>
    </div>
  );
}

export default App;
