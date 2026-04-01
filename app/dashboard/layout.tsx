"use client";
import React from "react";
import Header from "./_components/Header";

function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen theme-transition overflow-x-hidden" style={{ background: "var(--background)" }}>
      {/* Main Container - Full Width */}
      <div className="flex flex-col min-h-screen transition-all duration-300">
        <Header />
        <main className="flex-1 px-4 py-5 md:px-8 md:py-8 max-w-[1600px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

export default Layout;
