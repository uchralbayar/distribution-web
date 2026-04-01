"use client"

import { useFilterState } from "@/hooks/useFilterState"
import { useGetInboxMessages } from "@/modules/monitoring/messages/data/use-cases/queries/useGetInboxMessages"
import { useGetOutboxMessages } from "@/modules/monitoring/messages/data/use-cases/queries/useGetOutboxMessages"
import { MessageList } from "@/modules/monitoring/messages/ui/list"
import { MessageFilterForm } from "@/modules/monitoring/messages/ui/list/filters/form"
import { MessageFilterParams } from "@/modules/monitoring/messages/ui/list/filters/schema"
import { fromUrl, toUrl } from "@/modules/monitoring/messages/ui/list/filters/utils"
import { Page } from "@/shared/page"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"
import { useParams } from "next/navigation"

export default function MessagesPage() {
  const pageParams = useParams()
  const moduleId = Number(pageParams.id.toString())

  const { params, setQuery } = useFilterState<MessageFilterParams>(fromUrl, toUrl)

  const inbox = useGetInboxMessages({ module: moduleId, ...params })
  const outbox = useGetOutboxMessages({ module: moduleId, ...params })

  const title = () =>
    ({
      0: "Интеграци оролтын модуль",
      1: "Мастер дата модуль",
      2: "Хэрэглэгчийн модуль",
      3: "Захиалгын модуль",
      4: "Бараа материалын модуль",
      5: "Пакежийн модуль",
      6: "Түгээлтийн модуль",
      7: "Тооцооллын модуль",
      8: "Интеграци гаралтын модуль",
    }[moduleId] ?? "")

  return (
    <Page>
      <PageContent>
        <PageCard title={title()} description="">
          <div className="space-y-10 pt-4">
            <MessageFilterForm value={params} onChange={setQuery} />
            <MessageList module={moduleId} inbox={inbox} outbox={outbox} />
          </div>
        </PageCard>
      </PageContent>
    </Page>
  )
}
