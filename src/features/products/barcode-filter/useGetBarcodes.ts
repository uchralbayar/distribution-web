import { ProductsRoutes } from "../api-routes"
import { BarcodeFilterResponse } from "./barcode-filter-schema"
import { ProductBarcodeFilterParams } from "./product-filter/product-filter-schema"
import api from "@/lib/api"
import { PagedData } from "@/types/paged-data"
import { useQuery } from "@tanstack/react-query"

const getBarcodesAsync = async (params: ProductBarcodeFilterParams) => {
  let query = `page=${params.page}`
  query += `&page_size=${params.pageSize}`
  query += `&search_term=${params.searchTerm ? params.searchTerm : ""}`
  const { data } = await api.get<PagedData<BarcodeFilterResponse>>(ProductsRoutes.getBarcodes(query))
  return data
}

export const useGetBarcodes = (params: ProductBarcodeFilterParams) => {
  const { data, isLoading, error, refetch, isFetching } = useQuery({
    queryKey: ["get-product-barcodes"],
    queryFn: async () => await getBarcodesAsync(params),
    retry: false,
  })

  return { data, isLoading: isLoading || isFetching, error: error as any, refetch }
}
