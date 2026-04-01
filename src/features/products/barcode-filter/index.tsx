import BarcodeFilterColumns from "./barcode-filter-columns"
import { BarcodeFilterResponse } from "./barcode-filter-schema"
import { ProductBarcodeFilterForm } from "./product-filter/product-filter-form"
import {
  ProductBarcodeFilterParams,
  ProductBarcodeFilterSchema,
} from "./product-filter/product-filter-schema"
import { useGetBarcodes } from "./useGetBarcodes"
import { DataListPro } from "@/components/data-list-pro"
import { PagedData } from "@/types/paged-data"
import { useSearchParams } from "next/navigation"
import React, { useEffect, useState } from "react"

interface IProps {
  onItemAddedResponse: (product: BarcodeFilterResponse) => void
}

const BarcodeFilterList: React.FC<IProps> = ({ onItemAddedResponse }) => {
  const searchParams = useSearchParams()
  const [searchTerm, setSearchTerm] = useState(searchParams.get("search_term") || "")

  const parsedFilter = ProductBarcodeFilterSchema.safeParse({
    searchTerm,
    page: searchParams.get("page") || undefined,
    pageSize: searchParams.get("page_size") || undefined,
  })

  if (!parsedFilter.success) {
    throw new Error(parsedFilter.error.message)
  }

  const { isLoading, error, data, refetch } = useGetBarcodes(parsedFilter.data)

  useEffect(() => {
    refetch()
  }, [searchTerm, refetch])

  if (error) {
    return <div>Error message: {error.message}</div>
  }

  if (isLoading) {
    return <div>Loading...</div>
  }

  const handleFilterChange = (newFilterParams: ProductBarcodeFilterParams) => {
    setSearchTerm(newFilterParams.searchTerm || "")
  }
  const columns = BarcodeFilterColumns({ onItemAddedResponse })
  return (
    <DataListPro
      data={data}
      columns={columns}
      facetedFilters={[
        <ProductBarcodeFilterForm key={0} filterParams={parsedFilter.data} onChange={handleFilterChange} />,
      ]}
    />
  )
}

export default BarcodeFilterList
