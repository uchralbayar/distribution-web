import { getAimags } from "../apis"
import { AimagType } from "../types/aimag-type"
import { useQuery } from "@tanstack/react-query"

interface IProps {
  onDataLoaded?: (datas: AimagType[]) => void
}

const useGetAimags = ({ onDataLoaded }: IProps) => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["get-aimags"],
    queryFn: async () => {
      var data = await getAimags()
      if (onDataLoaded) {
        onDataLoaded(data)
      }
      return data
    },
  })

  return { data, isLoading, error: error as any, refetch }
}

export default useGetAimags
