import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import CommandPalette from './CommandPalette';

export default function DashboardLayout({ activeSection, setActiveSection, viewMode, setViewMode, children }) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(() => {
    return localStorage.getItem('sidebar-collapsed') === 'true';
  });

  useEffect(() => {
    localStorage.setItem('sidebar-collapsed', String(collapsed));
  }, [collapsed]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCommandPaletteOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const sidebarWidth = collapsed ? 68 : 240;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Sidebar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        viewMode={viewMode}
      />

      {/* Desktop layout */}
      <div
        className="hidden md:block transition-all duration-300"
        style={{ marginLeft: `${sidebarWidth}px` }}
      >
        <TopBar
          activeSection={activeSection}
          onCommandPaletteOpen={() => setCommandPaletteOpen(true)}
          onMobileMenuOpen={() => setIsMobileOpen(true)}
          viewMode={viewMode}
          setViewMode={setViewMode}
        />
        <main className="p-6 min-h-[calc(100vh-64px)]">
          {children}
        </main>
      </div>

      {/* Mobile layout */}
      <div className="md:hidden">
        <TopBar
          activeSection={activeSection}
          onCommandPaletteOpen={() => setCommandPaletteOpen(true)}
          onMobileMenuOpen={() => setIsMobileOpen(true)}
          viewMode={viewMode}
          setViewMode={setViewMode}
        />
        <main className="p-4 min-h-[calc(100vh-64px)]">
          {children}
        </main>
      </div>

      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onNavigate={(section) => {
          setActiveSection(section);
          setCommandPaletteOpen(false);
        }}
      />
    </div>
  );
}
