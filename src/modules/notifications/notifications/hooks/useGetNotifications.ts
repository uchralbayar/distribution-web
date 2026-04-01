"use client"

import { getNotifications } from "../apis"
import { useQuery } from "@tanstack/react-query"

const useGetNotifications = () => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["get-notifications"],
    queryFn: async () => {
      return await getNotifications()
    },
    retry: false,
  })

  return { data: data!, isLoading, error: error as any, refetch }
}

export default useGetNotifications
