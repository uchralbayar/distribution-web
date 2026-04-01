"use client"

import { useGetTransportPrices } from "../../hooks/useGetTransportPrices"
import { TransportPriceColumns } from "./columns"
import TransportPriceFilterForm from "./filters/form"
import { TransportPriceFilterParams } from "./filters/schema"
import { fromUrl, toUrl } from "./filters/utils"
import { DataListPro } from "@/components/data-list-pro"
import { useFilterState } from "@/hooks/useFilterState"

export default function TransportPriceListDataTable() {
  const { params, setQuery } = useFilterState<TransportPriceFilterParams>(fromUrl, toUrl)
  const { data, isLoading, error } = useGetTransportPrices(params)

  return (
    <DataListPro
      data={data}
      columns={TransportPriceColumns}
      isLoading={isLoading}
      errorText={error?.message}
      defaultColumnVisibility={{
        "Үүсгэсэн хэрэглэгч": false,
        "Үүсгэсэн огноо": false,
        "Зассан хэрэглэгч": false,
        "Зассан огноо": false,
        "Устгасан огноо": false,
      }}
      facetedFilters={[<TransportPriceFilterForm key={0} value={params} onChange={setQuery} />]}
    />
  )
}
