"use client"

import { getDrivers } from "../apis"
import { IDriver } from "@/features/drivers/types/driver"
import { useQuery } from "@tanstack/react-query"

const useDrivers = () => {
  const { data, isLoading, error, refetch } = useQuery<IDriver[]>({
    queryKey: ["drivers"],
    queryFn: async () => {
      return await getDrivers()
    },
    retry: false,
  })

  return { data: data!, isLoading, error: error as any, refetch }
}

export default useDrivers
