export default function DashboardHeader() {
  return (
    <header className="border-b border-border px-4 py-4 sm:px-8"
      style={{ background: 'linear-gradient(180deg, oklch(0.1 0.025 250), var(--color-background))' }}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center glow-neon"
            style={{ background: 'var(--gradient-neon)' }}>
            <span className="text-xl">🤖</span>
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-bold tracking-tight text-foreground">
              AGV Control Dashboard
            </h1>
            <p className="text-xs text-muted-foreground tracking-wider uppercase">
              Autonomous Ground Vehicle • Live Monitoring
            </p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-3">
          <div className="status-indicator">
            <div className="status-dot status-dot-active" />
            <span className="text-primary">System Online</span>
          </div>
        </div>
      </div>
    </header>
  );
}
