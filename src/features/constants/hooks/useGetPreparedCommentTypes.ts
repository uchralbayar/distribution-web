"use client"

import { getPreparedCommentTypes } from "@/features/constants/apis"
import { IConstantResponse } from "@/features/constants/types/IConstantResponse"
import { useQuery } from "@tanstack/react-query"

const useGetPreparedCommentTypes = () => {
  const { data, isLoading, error, refetch } = useQuery<IConstantResponse[]>({
    queryKey: ["prepared-comment-types"],
    queryFn: async () => {
      return await getPreparedCommentTypes()
    },
    retry: false,
  })

  return { data: data!, isLoading, error: error as any, refetch }
}

export default useGetPreparedCommentTypes
