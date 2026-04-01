import { ProductsRoutes } from "@/features/products/api-routes"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"

const DeleteProductItemAsync = async (id: string, itemId: string) => {
  return await api.delete(ProductsRoutes.removeItem(id, itemId))
}

export const useDeleteProductItem = (id: string, itemId: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["delete-product-item", id],
    mutationFn: async () => await DeleteProductItemAsync(id, itemId),
    retry: false,
  })

  return { isDeleting: isPending, deleteAsync: mutateAsync }
}
