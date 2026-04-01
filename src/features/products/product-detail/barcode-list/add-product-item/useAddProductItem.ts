import { ProductsRoutes } from "@/features/products/api-routes"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"
import { AddProductItemRequest } from "./add-product-item-form-schema"

const AddProductItemAsync = async (id: string, request: AddProductItemRequest) => {
  return await api.post(ProductsRoutes.addItem(id), request)
}

export const useAddProductItem = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["add-product-item", id],
    mutationFn: async (request: AddProductItemRequest) => {
      return await AddProductItemAsync(id, request)
    },
    retry: false,
  })

  return { isPending, mutateAsync }
}
