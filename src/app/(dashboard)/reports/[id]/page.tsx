"use client"

import { PreviewContent } from "@/modules/reports/reports/preview-content"
import { useGetReportById } from "@/modules/reports/reports/report-detail/useGetReportById"
import { ReportParameterForm } from "@/modules/reports/reports/report-parameter-form"
import { ContentResponse } from "@/modules/reports/reports/report-parameter-form/content-response"
import { Page } from "@/shared/page"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"
import { ViewError } from "@/shared/view-error"
import { ViewLoading } from "@/shared/view-loading"
import { useParams } from "next/navigation"
import { useState } from "react"

const ReportsPage = () => {
  const params = useParams()
  const reportId = params.id.toString()
  const { isLoading, error, data } = useGetReportById(reportId)

  const [content, setContent] = useState<ContentResponse>()

  if (isLoading) return <ViewLoading />
  if (error) return <ViewError error={error} />

  return (
    <Page>
      <PageContent className="flex w-full flex-col-reverse gap-4 2xl:flex-row">
        <div className="flex flex-1 items-center justify-center">
          <PreviewContent endpoint={data!.path} content={content} />
        </div>
        <PageCard
          className="2xl:w-[300px]"
          title="Шүүлт"
          description="Тайлангийн шүүлтийг энд хийж, шүүх товч дарж тайлангаа авна уу."
        >
          <ReportParameterForm report={data!} onLoaded={setContent} />
        </PageCard>
      </PageContent>
    </Page>
  )
}

export default ReportsPage
