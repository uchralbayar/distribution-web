import { ITransportOrderListFilterArgs } from "./types/Responses/ITransportOrderListFilterArgs"
import { getLocalStorage, setLocalStorage } from "@/lib/local-storage"
import { PaginationParam } from "@/types/pagination-param"

const filter_args_storage_key = "order-filter-args"
const pagination_param_storage_key = "order-pagination-param"

const getTransportOrderFilterArgs = () => {
  const filterArgs = getLocalStorage<ITransportOrderListFilterArgs>(filter_args_storage_key)
  const today = new Date().toISOString().split("T")[0]

  if (filterArgs == null) {
    return {
      beginDate: today,
      endDate: today,
    }
  }

  return filterArgs
}

const setTransportOrderFilterArgs = async (filterArgs: ITransportOrderListFilterArgs) => {
  setLocalStorage(filter_args_storage_key, filterArgs)
}

const getTransportOrderPaginationParam = () => {
  const param = getLocalStorage<PaginationParam>(pagination_param_storage_key)

  if (param == null) {
    return { page: 1, pageSize: 10 }
  }

  return param
}

const setTransportOrderPaginationParam = (paginationParam: PaginationParam) => {
  setLocalStorage(pagination_param_storage_key, paginationParam)
}

export {
  filter_args_storage_key,
  pagination_param_storage_key,
  getTransportOrderFilterArgs,
  setTransportOrderFilterArgs,
  getTransportOrderPaginationParam,
  setTransportOrderPaginationParam,
}
