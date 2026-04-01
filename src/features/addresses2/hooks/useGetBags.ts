"use client"

import { getBags } from "../apis"
import { BagType } from "../types/bag-type"
import { useQuery } from "@tanstack/react-query"

interface IProps {
  soumId?: string
  onDataLoaded: (datas: BagType[]) => void
}

const useGetBags = ({ soumId, onDataLoaded }: IProps) => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["get-bags", soumId],
    queryFn: async () => {
      var data = await getBags(soumId)
      onDataLoaded(data)
      return data
    },
  })

  return { data, isLoading, error: error as any, refetch }
}

export default useGetBags
