import { InvoiceFilterParams } from "../invoice-filter/invoice-filter-schema"
import InvoiceColumns from "./invoice-columns"
import { useGetInvoices } from "./useGetInvoices"
import { DataListPro } from "@/components/data-list-pro"
import React from "react"

interface IProps {
  params: InvoiceFilterParams
  filter: React.ReactElement
}

const InvoiceList: React.FC<IProps> = ({ params, filter }) => {
  const { isLoading, error, data, refetch } = useGetInvoices(params)
  const columns = InvoiceColumns({ onChanged: refetch })

  return (
    <DataListPro
      data={data}
      columns={columns}
      isLoading={isLoading}
      errorText={error?.message}
      facetedFilters={[filter]}
      defaultColumnVisibility={{
        "Нийт эзлэхүүн (м3)": false,
        "Нийт явсан км": false,
        "Үүсгэсэн хэрэглэгч": false,
        "Үүсгэсэн огноо": false,
        "Зассан хэрэглэгч": false,
        "Зассан огноо": false,
      }}
      viewOption={true}
    />
  )
}

export default InvoiceList
