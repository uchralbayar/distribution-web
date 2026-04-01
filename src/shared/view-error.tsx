import React from "react"

export function ViewError({ error }: { error: Error }) {
  return <div>Error: {error.message}</div>
}
