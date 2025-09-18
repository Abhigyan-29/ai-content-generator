"use client"

import React, { useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { FileClock, Home, Settings, WalletIcon } from "lucide-react"
import { usePathname } from "next/navigation"
import { UserButton } from "@clerk/nextjs"

function SideNav() {
  const MenuList = [
    {
      name: "Home",
      icon: Home,
      path: "/dashboard",
    },
    {
      name: "History",
      icon: FileClock,
      path: "/dashboard/history",
    },
    {
      name: "Settings",
      icon: Settings,
      path: "/dashboard/settings",
    },
  ]

  const path = usePathname()

  useEffect(() => {
    console.log("Current path =>", path)
  }, [path])

  return (
    <div className="h-screen relative p-5 shadow-sm border bg-white flex flex-col">
      {/* Logo */}
      <div className="flex justify-center">
        <Image src="/logo.svg" alt="logo" width={120} height={100} />
      </div>

      

      {/* Menu */}
      <div className="mt-30 flex flex-col gap-2">
        {MenuList.map((menu) => (
          <Link
            key={menu.path}
            href={menu.path}
            className={`flex gap-2 p-3 rounded-lg items-center cursor-pointer transition-colors
              hover:bg-gray-500 hover:text-white
              ${path === menu.path ? "bg-gray-800 text-white" : ""}
            `}
          >
            <menu.icon className="h-6 w-6" />
            <h2 className="text-lg">{menu.name}</h2>
          </Link>
        ))}
      </div>
     <div className="absolute bottom-4 left-5 ">
  <UserButton/>
</div>

    </div>
  )
}

export default SideNav
