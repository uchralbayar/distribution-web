"use client"

import { getRoles } from "../apis"
import { RoleSummaryType } from "../types/role-summary-type"
import { useQuery } from "@tanstack/react-query"

const useGetRoles = () => {
  const { data, isLoading, error, refetch } = useQuery<RoleSummaryType[]>({
    queryKey: ["get-roles"],
    queryFn: async () => {
      return await getRoles()
    },
    retry: false,
  })

  return { data, isLoading, error: error as any, refetch }
}

export default useGetRoles
