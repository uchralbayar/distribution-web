"use client"

import { getSoums } from "../apis"
import { SoumType } from "../types/soum-type"
import { useQuery } from "@tanstack/react-query"

interface IProps {
  aimagId?: string
  onDataLoaded?: (datas: SoumType[]) => void
}

const useGetSoums = ({ aimagId, onDataLoaded }: IProps) => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["get-soums", aimagId],
    queryFn: async () => {
      var data = await getSoums(aimagId)
      if (onDataLoaded) {
        onDataLoaded(data)
      }
      return data
    },
  })

  return { data, isLoading, error: error as any, refetch }
}

export default useGetSoums
