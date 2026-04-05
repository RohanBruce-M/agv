import { useState } from 'react';
import { startAutonomous, setManualMode, stopRobot, setTarget } from '@/lib/agv-api';
import { toast } from 'sonner';

interface ControlPanelProps {
  onModeChange: (mode: 'auto' | 'manual') => void;
  onStatusChange: (status: 'moving' | 'stopped') => void;
}

export default function ControlPanel({ onModeChange, onStatusChange }: ControlPanelProps) {
  const [targetLat, setTargetLat] = useState('');
  const [targetLon, setTargetLon] = useState('');
  const [powerOn, setPowerOn] = useState(false);

  const handleAuto = () => {
    startAutonomous().catch(() => {});
    onModeChange('auto');
    onStatusChange('moving');
    toast.success('Autonomous mode activated');
  };

  const handleManual = () => {
    setManualMode().catch(() => {});
    onModeChange('manual');
    toast.success('Manual mode activated');
  };

  const handleStop = () => {
    stopRobot().catch(() => {});
    onStatusChange('stopped');
    toast.error('EMERGENCY STOP ENGAGED');
  };

  const handleSetTarget = () => {
    const lat = parseFloat(targetLat);
    const lon = parseFloat(targetLon);
    if (isNaN(lat) || isNaN(lon)) {
      toast.error('Invalid coordinates');
      return;
    }
    setTarget(lat, lon).catch(() => {});
    toast.success(`Target set: ${lat.toFixed(6)}, ${lon.toFixed(6)}`);
  };

  const handlePower = (on: boolean) => {
    setPowerOn(on);
    if (!on) {
      stopRobot().catch(() => {});
      onStatusChange('stopped');
    }
    toast.success(on ? 'System powered ON' : 'System powered OFF');
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Mode Controls */}
      <div>
        <div className="section-title">Mode Selection</div>
        <div className="flex flex-wrap gap-2">
          <button className="btn-neon flex-1 min-w-[100px]" onClick={handleAuto}>
            ⚡ Autonomous
          </button>
          <button className="btn-secondary-control flex-1 min-w-[100px]" onClick={handleManual}>
            🎮 Manual
          </button>
        </div>
      </div>

      {/* Power Controls */}
      <div>
        <div className="section-title">Power</div>
        <div className="flex flex-wrap gap-2">
          <button
            className={`flex-1 min-w-[80px] ${powerOn ? 'btn-secondary-control' : 'btn-neon'}`}
            onClick={() => handlePower(true)}
          >
            ⚡ Power ON
          </button>
          <button
            className={`flex-1 min-w-[80px] ${!powerOn ? 'btn-secondary-control' : 'btn-danger'}`}
            onClick={() => handlePower(false)}
          >
            ⏻ Power OFF
          </button>
        </div>
      </div>

      {/* Emergency Stop */}
      <div>
        <button
          className="btn-danger w-full py-4 text-base tracking-widest"
          onClick={handleStop}
        >
          🛑 EMERGENCY STOP
        </button>
      </div>

      {/* Target Coordinates */}
      <div>
        <div className="section-title">Target Coordinates</div>
        <div className="flex flex-col gap-2">
          <input
            className="input-control"
            type="text"
            placeholder="Target Latitude"
            value={targetLat}
            onChange={(e) => setTargetLat(e.target.value)}
          />
          <input
            className="input-control"
            type="text"
            placeholder="Target Longitude"
            value={targetLon}
            onChange={(e) => setTargetLon(e.target.value)}
          />
          <button className="btn-neon w-full" onClick={handleSetTarget}>
            📍 Set Target
          </button>
        </div>
      </div>
    </div>
  );
}
