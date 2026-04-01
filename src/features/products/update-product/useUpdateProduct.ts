import { ProductsRoutes } from "../api-routes"
import { UpdateProductRequest } from "./update-product-request"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

const updateProductAsync = async (id: string, request: UpdateProductRequest) => {
  return await api.put(ProductsRoutes.update(id), request)
}

export const useUpdateProduct = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["update-product", id],
    mutationFn: async (request: UpdateProductRequest) => await updateProductAsync(id, request),
    retry: false,
  })

  return { isUpdating: isPending, updateAsync: mutateAsync }
}
