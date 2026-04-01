import { Button } from "../ui/button"
import { StateChangeLogResponse } from "./state-change-log-schema"
import { StateChangeLogSheet } from "./state-change-log-sheet"
import React, { useState } from "react"

interface IProps {
  title: string
  description: string
  data: StateChangeLogResponse[]
}

export const StateChangeLogButton: React.FC<IProps> = ({ title, description, data }) => {
  const [open, setOpen] = useState<boolean>(false)

  return (
    <>
      {data.length > 0 && (
        <Button variant="ghost" onClick={() => setOpen(true)}>
          Төлвийн түүх
        </Button>
      )}
      <StateChangeLogSheet
        title={title}
        description={description}
        open={open}
        data={data}
        setOpen={setOpen}
      />
    </>
  )
}
