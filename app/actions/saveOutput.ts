"use server"

import { db } from "@/utils/db"
import { AIOutput } from "@/utils/schema"

export async function saveAIOutput({
  formData,
  templateSlug,
  aiResponse,
  createdBy,
}: {
  formData: string
  templateSlug: string
  aiResponse: string
  createdBy: string
}) {
  if (!templateSlug) return

  try {
    await db.insert(AIOutput).values({
      formData,
      templateSlug,
      aiResponse,
      createdBy,
      createdAt: new Date(),
    })
    console.log("✅ Saved to DB")
  } catch (err) {
    console.error("❌ DB save failed:", err)
    // Don't throw — generation should still succeed even if DB save fails
  }
}
