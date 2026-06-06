import Image from "next/image";
import Sidebar from "./_components/sidebar";
import { Icon } from "@/components/Icon";
import { icons } from "@/lib/icons";
import Navbar from "./_components/navbar";
import MainSection from "./_components/mainSection";
export default function Home({ children }: { children?: React.ReactNode }) {
  return (
    <>
      {/* Google Font */}
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Mono:wght@400;500&display=swap');`}</style>

      <div
        className="flex h-screen w-screen bg-[#ffffff] overflow-hidden"
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >
        {/* Sidebar — full height, fixed width, never scrolls */}
        <Sidebar />

        {/* Right column — navbar + content */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          {/* Navbar — full width of remaining space */}
          <Navbar />

          {/* Page content placeholder */}
          <main className="flex-1 overflow-auto p-6 bg-[#ffffff]">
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
