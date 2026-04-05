import { createFileRoute } from '@tanstack/react-router';
import { useState, useEffect, useRef } from 'react';
import { Toaster } from 'sonner';
import gsap from 'gsap';
import DashboardHeader from '@/components/DashboardHeader';
import GPSMap from '@/components/GPSMap';
import JoystickControl from '@/components/JoystickControl';
import ControlPanel from '@/components/ControlPanel';
import StatusPanel from '@/components/StatusPanel';
import { fetchGPS } from '@/lib/agv-api';

export const Route = createFileRoute('/')({
  component: AGVDashboard,
});

function AGVDashboard() {
  const [gps, setGps] = useState({ lat: 20.5937, lon: 78.9629 });
  const [mode, setMode] = useState<'auto' | 'manual'>('manual');
  const [status, setStatus] = useState<'moving' | 'stopped'>('stopped');
  const cardsRef = useRef<HTMLDivElement>(null);

  // GSAP animations on mount
  useEffect(() => {
    if (!cardsRef.current) return;
    const cards = cardsRef.current.querySelectorAll('.dashboard-card');
    gsap.fromTo(
      cards,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out' }
    );
  }, []);

  // Poll GPS
  useEffect(() => {
    const interval = setInterval(() => {
      fetchGPS()
        .then((data) => setGps(data))
        .catch(() => {});
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen grid-pattern">
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: 'var(--color-card)',
            color: 'var(--color-foreground)',
            border: '1px solid var(--color-border)',
          },
        }}
      />
      <DashboardHeader />

      <main className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8" ref={cardsRef}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Live GPS Map - spans 2 columns on large screens */}
          <div className="dashboard-card card-dashboard lg:col-span-2">
            <div className="section-title">Live GPS Tracking</div>
            <GPSMap lat={gps.lat} lon={gps.lon} />
          </div>

          {/* Status Panel */}
          <div className="dashboard-card card-dashboard">
            <StatusPanel
              lat={gps.lat}
              lon={gps.lon}
              mode={mode}
              status={status}
            />
          </div>

          {/* Control Panel */}
          <div className="dashboard-card card-dashboard lg:col-span-2">
            <ControlPanel
              onModeChange={setMode}
              onStatusChange={setStatus}
            />
          </div>

          {/* Joystick */}
          <div className="dashboard-card card-dashboard flex flex-col items-center">
            <div className="section-title w-full">Joystick Control</div>
            <JoystickControl />
          </div>
        </div>
      </main>
    </div>
  );
}
