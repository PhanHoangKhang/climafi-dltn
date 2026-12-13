import { Bell, Search } from "lucide-react";

export default function DashboardTopbar() {
  return (
    <header className="sticky top-14 z-10 flex h-14 items-center justify-between border-b border-border bg-surface px-4 md:top-0 md:px-8">
      <div className="flex items-center gap-2 text-xs text-text-secondary">
        <span>Workspace</span>
        <span className="text-text-muted">/</span>
        <span className="text-text-primary">Overview</span>
      </div>
      <div className="flex items-center gap-3">
        <button
          aria-label="Search"
          className="grid size-8 place-items-center rounded-md text-text-secondary hover:bg-surface-secondary"
        >
          <Search size={17} />
        </button>
        <button
          aria-label="Notifications"
          className="grid size-8 place-items-center rounded-md text-text-secondary hover:bg-surface-secondary"
        >
          <Bell size={17} />
        </button>
      </div>
    </header>
  );
}
