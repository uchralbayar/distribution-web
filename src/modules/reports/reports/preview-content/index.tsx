import { ContentResponse } from "../report-parameter-form/content-response"
import { useGetEmptyContent } from "./useGetEmptyContent"
import { ViewError } from "@/shared/view-error"
import { ViewLoading } from "@/shared/view-loading"
import React, { useEffect, useMemo, useState } from "react"

interface IProps {
  endpoint: string
  content?: ContentResponse
}

export const PreviewContent = ({ endpoint, content }: IProps) => {
  const { isLoading, error, data: emptyContent } = useGetEmptyContent(endpoint)

  const effectiveContent = useMemo(() => content ?? emptyContent, [content, emptyContent])

  const [url, setUrl] = useState<string>()

  useEffect(() => {
    if (!effectiveContent) {
      setUrl(undefined)
      return
    }

    const objectUrl = URL.createObjectURL(effectiveContent.blob)
    setUrl(objectUrl)

    return () => {
      URL.revokeObjectURL(objectUrl)
    }
  }, [effectiveContent?.blob])

  if (isLoading) return <ViewLoading />
  if (error) return <ViewError error={error} />
  if (!effectiveContent) return <div>Тайлан хараахан үүсээгүй байна.</div>

  const { contentType, fileName } = effectiveContent

  if (contentType === "application/pdf") {
    return (
      <iframe key="report-frame" src={url} width="100%" style={{ height: "90vh" }} title="PDF Preview" />
    )
  }

  return (
    <div className="flex h-[90vh] flex-col items-center justify-center space-y-4">
      <p>Энэ тайлан Excel файл хэлбэрээр үүссэн байна.</p>
      <a
        href={url}
        download={fileName || "report.xlsx"}
        className="rounded bg-primary px-4 py-2 text-white"
      >
        Excel тайлан татах
      </a>
    </div>
  )
}
