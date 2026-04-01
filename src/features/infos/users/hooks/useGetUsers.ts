import { getUsers } from "../users-api"
import { useQuery } from "@tanstack/react-query"

export const useGetUsers = (isIncludeDeleted: boolean) => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["get-users"],
    queryFn: async () => {
      return await getUsers(isIncludeDeleted)
    },
    retry: false,
  })

  return { data: data!, isLoading, error: error as any, refetch }
}
