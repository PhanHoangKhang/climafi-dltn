import { CloudRain } from "lucide-react";

export default function HomeFooter() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-5 py-8 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <a href="#home" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-brand">
            <CloudRain size={18} className="text-white" />
          </span>
          <span className="font-bold">ClimaFi</span>
        </a>
        <p className="text-xs text-text-muted">
          © 2026 ClimaFi. All rights reserved.
        </p>
        <a
          href="mailto:contact@climafi.example"
          className="text-xs text-text-secondary transition hover:text-brand"
        >
          Contact Us
        </a>
      </div>
    </footer>
  );
}
