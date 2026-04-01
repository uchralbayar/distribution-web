import { getUserById } from "../users-api"
import { useQuery } from "@tanstack/react-query"

export const useGetUserById = (id: string) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["get-user-by-id", id],
    queryFn: () => getUserById(id),
    retry: false,
  })

  return { data: data!, isLoading, error: error as any }
}
