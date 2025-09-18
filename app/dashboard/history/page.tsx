"use client"

import React, { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Trash2, Upload, Download } from "lucide-react"

// Define type for history items
interface HistoryItem {
  id: string
  title: string // Search title
  content: string // AI generated content
  createdAt: string // ISO date string
}

const STORAGE_KEY = "searchHistory_v2"

function HistoryPage() {
  const [history, setHistory] = useState<HistoryItem[]>([])

  // Load history from localStorage
  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      setHistory(JSON.parse(raw))
    }
  }, [])

  // Save history back to localStorage when updated
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history))
  }, [history])

  // Clear history
  const clearHistory = () => {
    if (confirm("Are you sure you want to clear all history?")) {
      setHistory([])
    }
  }

  // Delete a single entry
  const deleteEntry = (id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id))
  }

  // Export history
  const exportHistory = () => {
    const blob = new Blob([JSON.stringify(history, null, 2)], {
      type: "application/json",
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `search-history-${new Date().toISOString().split("T")[0]}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  // Import history
  const importHistory = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target?.result as string)
        if (Array.isArray(imported)) {
          setHistory((prev) => {
            const merged = [...prev, ...imported]
            const unique = Array.from(new Map(merged.map((i) => [i.id, i])).values())
            return unique.sort((a, b) =>
              new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
            )
          })
          alert("✅ History imported successfully!")
        } else {
          alert("❌ Invalid JSON format")
        }
      } catch (err) {
        alert("❌ Failed to parse file")
      }
    }
    reader.readAsText(file)
  }

  return (
    <div className="p-8 space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">📜 Search History</h1>
        <div className="flex gap-3">
          <Button onClick={exportHistory} variant="secondary" className="flex items-center gap-2">
            <Download size={18} /> Export
          </Button>
          <label>
            <input
              type="file"
              accept=".json"
              onChange={importHistory}
              className="hidden"
            />
            <Button variant="secondary" className="flex items-center gap-2">
              <Upload size={18} /> Import
            </Button>
          </label>
          <Button onClick={clearHistory} variant="destructive" className="flex items-center gap-2">
            <Trash2 size={18} /> Clear All
          </Button>
        </div>
      </div>

      {/* History List */}
      {history.length === 0 ? (
        <p className="text-gray-500">No search history yet. Start generating content!</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {history.map((item) => {
            const wordCount = item.content.trim().split(/\s+/).length
            const date = new Date(item.createdAt)

            return (
              <Card key={item.id} className="hover:shadow-lg transition border border-gray-200">
                <CardHeader className="flex flex-col gap-2">
                  <CardTitle className="text-lg font-semibold truncate">
                    {item.title}
                  </CardTitle>
                  <p className="text-sm text-gray-500">
                    {date.toLocaleDateString()} {date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </p>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-gray-700 line-clamp-3">{item.content}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>📝 {wordCount} words</span>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-red-500 hover:text-red-700"
                      onClick={() => deleteEntry(item.id)}
                    >
                      Delete
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default HistoryPage
