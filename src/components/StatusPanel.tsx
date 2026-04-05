interface StatusPanelProps {
  lat: number;
  lon: number;
  mode: 'auto' | 'manual';
  status: 'moving' | 'stopped';
}

export default function StatusPanel({ lat, lon, mode, status }: StatusPanelProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="section-title">System Telemetry</div>

      <div className="grid grid-cols-2 gap-3">
        <StatusItem
          label="Latitude"
          value={lat.toFixed(6)}
          color="primary"
        />
        <StatusItem
          label="Longitude"
          value={lon.toFixed(6)}
          color="primary"
        />
        <StatusItem
          label="Mode"
          value={mode === 'auto' ? 'AUTONOMOUS' : 'MANUAL'}
          color={mode === 'auto' ? 'neon' : 'warning'}
        />
        <StatusItem
          label="Status"
          value={status === 'moving' ? 'MOVING' : 'STOPPED'}
          color={status === 'moving' ? 'neon' : 'muted'}
          pulse={status === 'moving'}
        />
      </div>

      {/* Connection Status */}
      <div className="flex items-center justify-between rounded-lg p-3"
        style={{ background: 'var(--color-secondary)' }}>
        <span className="text-xs text-muted-foreground uppercase tracking-wider">ESP32 Link</span>
        <div className="status-indicator">
          <div className="status-dot status-dot-active" />
          <span className="text-primary text-xs">Connected</span>
        </div>
      </div>
    </div>
  );
}

function StatusItem({
  label,
  value,
  color,
  pulse = false,
}: {
  label: string;
  value: string;
  color: string;
  pulse?: boolean;
}) {
  return (
    <div className="rounded-lg p-3 flex flex-col gap-1" style={{ background: 'var(--color-secondary)' }}>
      <span className="text-[0.65rem] text-muted-foreground uppercase tracking-wider">{label}</span>
      <div className="flex items-center gap-2">
        {pulse && <div className="status-dot status-dot-active" />}
        <span className={`text-sm font-mono font-bold text-${color}`}>{value}</span>
      </div>
    </div>
  );
}
