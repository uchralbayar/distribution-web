'use client'
import { useQuery } from "@tanstack/react-query";
import { IStoreman } from "@/features/storemans/types/storeman";
import { getStoremans } from "../apis";

const useStoremans = () => {
  const { data, isLoading, error, refetch } = useQuery<IStoreman[]>({
    queryKey: ['storemans'],
    queryFn: async () => {
      return await getStoremans()
    },
    retry: false
  })

  return { data: data!, isLoading, error: error as any, refetch }
}

export default useStoremans
