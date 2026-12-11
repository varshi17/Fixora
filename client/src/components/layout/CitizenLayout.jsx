import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { CitizenHeader } from './CitizenHeader';
import { AppSidebar } from './AppSidebar';
import { OfflineBanner } from '../issues/OfflineBanner';

export function CitizenLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  // Prevent background scrolling when mobile drawer is open
  useEffect(() => {
    if (mobileDrawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileDrawerOpen]);

  return (
    <div className="w-full min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#080D1A] text-[#0F172A] dark:text-[#F8FAFC] transition-colors">
      <OfflineBanner />
      <CitizenHeader onOpenMobileDrawer={() => setMobileDrawerOpen(true)} onOpenMobile={() => setMobileDrawerOpen(true)} />

      <div className="flex-1 flex w-full relative pt-16 sm:pt-20">
        {/* Unified Sidebar: Desktop fixed + Mobile slide-in */}
        <AppSidebar
          role="citizen"
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
          mobileOpen={mobileDrawerOpen}
          onCloseMobile={() => setMobileDrawerOpen(false)}
        />

        {/* Main Content dynamically adjusts left margin on desktop */}
        <main
          className={`flex-1 min-w-0 p-3.5 sm:p-6 lg:p-8 xl:p-10 pb-8 transition-[margin] duration-300 ml-0 ${
            sidebarCollapsed ? 'lg:ml-[76px]' : 'lg:ml-[260px]'
          }`}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}
