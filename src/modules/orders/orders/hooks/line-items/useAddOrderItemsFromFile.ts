import { AddOrderItemsFromFileRequest } from "../../components/order-detail/product-list/add-order-items-from-file/add-order-items-from-file-form-schema"
import warehouseApi from "@/lib/warehouse-api"
import { OrdersRoutes } from "@/modules/orders/orders/api-routes"
import { useMutation } from "@tanstack/react-query"

const AddOrderItemsFromFileAsync = async (id: string, request: AddOrderItemsFromFileRequest) => {
  const formData = new FormData()
  formData.append("file", request.file)
  return await warehouseApi.post(OrdersRoutes.addItemsFromFile(id), formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  })
}

export const useAddOrderItemsFromFile = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["add-order-items-from-file", id],
    mutationFn: async (request: AddOrderItemsFromFileRequest) => {
      return await AddOrderItemsFromFileAsync(id, request)
    },
    retry: false,
  })

  return { isPending, mutateAsync }
}
