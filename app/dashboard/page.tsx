"use client"
import React, { useState } from "react"
import SearchSection from "./_components/SearchSection"
import TemplateListSection from "./_components/TemplateListSection"

function Dashboard() {
  const [userSearchInput, setUserSearchInput] = useState<string>("")

  return (
    <div>
      {/* Hero Search Section */}
      <SearchSection onSearchInput={(value: string) => setUserSearchInput(value)} />

      {/* Template Grid */}
      <TemplateListSection userSearchInput={userSearchInput} />
    </div>
  )
}

export default Dashboard
