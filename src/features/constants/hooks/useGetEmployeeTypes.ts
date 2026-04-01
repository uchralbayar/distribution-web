"use client"

import { getEmployeeTypes } from "../apis"
import { useQuery } from "@tanstack/react-query"

const useGetEmployeeTypes = () => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["get-employee-types"],
    queryFn: async () => {
      return await getEmployeeTypes()
    },
    retry: false,
  })

  return { data, isLoading, error: error as any, refetch }
}

export default useGetEmployeeTypes
