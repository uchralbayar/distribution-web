import { ChevronRightIcon } from "@radix-ui/react-icons"
import Link from "next/link"
import React from "react"

const InfoBreadcrumb = ({ currentTitle }: { currentTitle: string }) => {
  return (
    <div className="mb-4 flex items-center space-x-1 text-sm text-muted-foreground">
      <Link href={"/infos"}>
        <div className="cursor-pointer overflow-hidden text-ellipsis whitespace-nowrap">Лавлах</div>
      </Link>
      <ChevronRightIcon className="h-4 w-4" />
      <div className="font-medium text-foreground">{currentTitle}</div>
    </div>
  )
}

export default InfoBreadcrumb
