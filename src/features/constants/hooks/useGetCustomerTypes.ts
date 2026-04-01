"use client"

import { getCustomerTypes, getEmployeeTypes } from "../apis"
import { useQuery } from "@tanstack/react-query"

const useGetCustomerTypes = () => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["get-customer-types"],
    queryFn: async () => {
      return await getCustomerTypes()
    },
    retry: false,
  })

  return { data, isLoading, error: error as any, refetch }
}

export default useGetCustomerTypes
