import { UserProfile } from "@clerk/nextjs"
import React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

function Settings() {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-gradient-to-br from-purple-500 via-blue-600 to-indigo-700">
      {/* Top Bar with Back Button */}
      <div className="p-6">
        <Link href="/dashboard">
          <Button
            variant="outline"
            className="flex items-center gap-2 bg-white/70 hover:bg-white text-gray-800 shadow-md"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Button>
        </Link>
      </div>

      {/* Main Content */}
      <div className="flex flex-1 items-center justify-center px-6">
        <div className="w-full max-w-3xl bg-white/90 backdrop-blur-md shadow-2xl rounded-2xl p-8 transition-transform transform hover:scale-[1.01]">
          <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
            ⚙️ Account Settings
          </h1>

          <UserProfile
            appearance={{
              elements: {
                card: "shadow-none border-none bg-transparent",
                headerTitle: "hidden",
                headerSubtitle: "hidden",
              },
            }}
          />
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center py-4 text-white text-sm opacity-80">
        Made with ❤️ by <span className="font-semibold">Abhigyan</span>
      </footer>
    </div>
  )
}

export default Settings
