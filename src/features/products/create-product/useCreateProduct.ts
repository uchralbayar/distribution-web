import { ProductsRoutes } from "../api-routes"
import api from "@/lib/api"
import { useMutation } from "@tanstack/react-query"
import { CreateProductRequest } from "./create-product-request"

const createProductAsync = async (request: CreateProductRequest) => {
  return await api.post(ProductsRoutes.create, request)
}

export const useCreateProduct = () => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["create-product"],
    mutationFn: createProductAsync,
    retry: false,
  })

  return { isCreating: isPending, createAsync: mutateAsync }
}
