"use client";
import React, { useState } from "react";
import SideNav from "./_components/SideNav";
 // ✅ use correct import name
import Header from "./_components/Header";

function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [totalUsage, setTotalUsage] = useState<number>(0); // ✅ lowercase number

  return (
   
      <div className="bg-slate-100 h-screen">
        <div className="md:w-64 hidden md:block fixed">
          <SideNav />
        </div>
        <div className="md:ml-64">
          <Header />
          {children}
        </div>
      </div>
    
  );
}

export default Layout;
