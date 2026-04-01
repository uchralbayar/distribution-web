import { useGetReports } from "./useGetReports"
import { Label } from "@/components/ui/label"
import { ViewError } from "@/shared/view-error"
import { ViewLoading } from "@/shared/view-loading"
import Link from "next/link"
import React from "react"

const ReportList = ({ selectedReportId }: { selectedReportId?: string }) => {
  const { isLoading, error, data } = useGetReports()

  if (isLoading) return <ViewLoading />
  if (error) return <ViewError error={error} />

  return (
    <div className="flex flex-col space-y-4 pt-2">
      <Label className="text-base font-semibold">Тайлан</Label>
      {data?.map((x) => (
        <Link key={x.id} href={`/reports/${x.id}`}>
          <Label
            className={`cursor-pointer text-gray-500 hover:underline ${
              x.id === selectedReportId ? "font-bold text-black dark:text-white" : ""
            }`}
          >
            {x.description}
          </Label>
        </Link>
      ))}
    </div>
  )
}

export default ReportList
