"use client"

import { DivisionsRoutes } from "../api-routes"
import { IDivision } from "@/features/divisions/division-list/division"
import api from "@/lib/api"
import { useQuery } from "@tanstack/react-query"

const getDivisionsAsync = async () => {
  const { data } = await api.get<IDivision[]>(DivisionsRoutes.get())
  return data
}

const useGetDivisions = () => {
  const { data, isLoading, error, refetch } = useQuery<IDivision[]>({
    queryKey: ["divisions"],
    queryFn: async () => {
      return await getDivisionsAsync()
    },
    retry: false,
  })

  return { data: data!, isLoading, error: error as any, refetch }
}

export default useGetDivisions
