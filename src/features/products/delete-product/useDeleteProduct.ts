import { ProductsRoutes } from "../api-routes"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

const deleteProductAsync = async (id: string) => {
  return await api.delete(ProductsRoutes.delete(id))
}

export const useDeleteProduct = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["delete-product", id],
    mutationFn: async () => await deleteProductAsync(id),
    retry: false,
  })

  return { isDeleting: isPending, deleteAsync: mutateAsync }
}
