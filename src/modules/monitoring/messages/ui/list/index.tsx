import { MessageResponse } from "../../data/contracts/MessageResponse"
import { MessageColumns } from "./columns"
import { DataListPro } from "@/components/data-list-pro"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PagedData } from "@/types/paged-data"
import React from "react"

type ListType = {
  data?: PagedData<MessageResponse>
  isLoading: boolean
  error: Error | null
}

type Props = {
  module: number
  inbox: ListType
  outbox: ListType
}

export const MessageList = ({ module, inbox, outbox }: Props) => {
  return (
    <Tabs defaultValue="inbox" className="space-y-2">
      <div className="flex flex-row items-center justify-between">
        <TabsList>
          <TabsTrigger value="inbox">Inbox ({inbox.data?.totalCount ?? 0})</TabsTrigger>
          <TabsTrigger value="outbox">Outbox ({outbox.data?.totalCount ?? 0})</TabsTrigger>
        </TabsList>
      </div>
      <TabsContent value="inbox">
        <DataListPro
          data={inbox.data}
          columns={MessageColumns(module, true)}
          isLoading={inbox.isLoading}
          errorText={inbox.error?.message}
        />
      </TabsContent>
      <TabsContent value="outbox">
        <DataListPro
          data={outbox.data}
          columns={MessageColumns(module, false)}
          isLoading={outbox.isLoading}
          errorText={outbox.error?.message}
        />
      </TabsContent>
    </Tabs>
  )
}
