import { ParameterForm } from "../parameter-form"
import { ReportDetailResponse } from "../report-detail/report-detail-schema"
import { ReportParameterResponse } from "../report-detail/report-parameter-schema"
import { ContentResponse } from "./content-response"
import { useGetContent } from "./useGetContent"
import ErrorToast from "@/components/error-toast"
import React, { useEffect } from "react"

interface IProps {
  report: ReportDetailResponse
  onLoaded: (content: ContentResponse) => void
}

export const ReportParameterForm = ({ report, onLoaded }: IProps) => {
  const { isPending, mutateAsync } = useGetContent(report.path)

  const filterHandle = async (formData: any) => {
    try {
      var query = getQuery(report.parameters ?? [], formData, false)
      const content = await mutateAsync({ query })

      onLoaded(content)
    } catch (error) {
      ErrorToast(error)
    }
  }

  const downloadExcelHandle = async (formData: any) => {
    try {
      const query = getQuery(report.parameters ?? [], formData, true)
      const content = await mutateAsync({ query })

      const url = URL.createObjectURL(content.blob)
      const a = document.createElement("a")
      a.href = url
      a.download = content.fileName || "report.xlsx"
      document.body.appendChild(a)
      a.click()
      a.remove()
      URL.revokeObjectURL(url)
    } catch (error) {
      ErrorToast(error)
    }
  }

  const getQuery = (reportParameters: ReportParameterResponse[], data: any, isExcel: boolean) => {
    let query = `is_empty=false&is_excel=${isExcel}`

    for (let index = 0; index < reportParameters.length; index++) {
      const reportParameter = reportParameters[index]

      if (reportParameter.parameterName === "date" && data.date) {
        query += `&begin_date=${formatDate(data.date.from)}&end_date=${formatDate(data.date.to)}`
      } else if (
        reportParameter.parameterName === "from_storage_ids" &&
        Array.isArray(data.from_storage_ids)
      ) {
        query += data.from_storage_ids.map((id: string) => `&from_storage_ids=${id}`).join("")
      } else if (reportParameter.parameterName === "vendor_ids" && Array.isArray(data.vendor_ids)) {
        query += data.vendor_ids.map((id: string) => `&vendor_ids=${id}`).join("")
      } else if (data[reportParameter.parameterName]) {
        query += `&${reportParameter.parameterName}=${data[reportParameter.parameterName]}`
      }
    }

    return query
  }

  const formatDate = (date: any) => date.toLocaleDateString("en-CA")

  return (
    <div className="flex flex-col space-y-2">
      <ParameterForm
        viewParameters={report.parameters ?? []}
        isPending={isPending}
        onSubmit={filterHandle}
        onDownloadExcel={downloadExcelHandle}
      />
    </div>
  )
}
