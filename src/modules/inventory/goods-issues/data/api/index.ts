import { GetGoodsIssuesRequest } from "../contracts/GetGoodsIssuesRequest"
import { GoodsIssueResponse } from "../contracts/GoodsIssueResponse"
import { GoodsIssueSummaryResponse } from "../contracts/GoodsIssueSummaryResponse"
import { routes } from "./routes"
import warehouseApi from "@/lib/warehouse-api"
import { PagedData } from "@/types/paged-data"

export const GoodsIssuesApi = {
  get: async (request: GetGoodsIssuesRequest) => {
    const { data } = await warehouseApi.get<PagedData<GoodsIssueSummaryResponse>>(routes.get(), {
      params: request,
    })
    return data
  },

  getById: async (id: string) => {
    const { data } = await warehouseApi.get<GoodsIssueResponse>(routes.getById(id))
    return data
  },

  print: async (request: GetGoodsIssuesRequest) => {
    const { data } = await warehouseApi.get(routes.print(), {
      params: request,
      responseType: "blob",
    })
    return data
  },

  export: async (request: GetGoodsIssuesRequest) => {
    return await warehouseApi.get(routes.export(), {
      params: request,
      responseType: "blob",
    })
  },

  printById: async (id: string) => {
    const { data } = await warehouseApi.get(routes.printById(id), { responseType: "blob" })
    return data
  },

  printByIdWithBarcode: async (id: string) => {
    const { data } = await warehouseApi.get(routes.printByIdWithBarcode(id), {
      responseType: "blob",
    })
    return data
  },
}
