"use client";
import { useState } from "react";
import Sidebar from "./_components/sidebar/sidebar";
import Navbar from "./_components/navbar";
import MainSection from "./_components/mainSection";

export default function Home({ children }: { children?: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Mono:wght@400;500&display=swap');`}</style>

      <div
        className="flex h-screen w-screen bg-white overflow-hidden"
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >
        {/* Mobile backdrop — tap to close */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-30 bg-black/40 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        {/* Right column */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          <Navbar onMenuClick={() => setSidebarOpen((prev) => !prev)} />

          <main className="flex-1 overflow-auto p-6 bg-white">
            {children ?? (
              <div className="h-full flex items-center justify-center">
                <MainSection />
              </div>
            )}
          </main>
        </div>
      </div>
    </>
  );
}
