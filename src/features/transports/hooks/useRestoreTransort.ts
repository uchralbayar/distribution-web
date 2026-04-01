import { restoreTransport } from "../transports-api"
import { useMutation } from "@tanstack/react-query"

export const useRestoreTransport = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["restore-transport", id],
    mutationFn: () => restoreTransport(id),
    retry: false,
  })

  return { isPending, mutateAsync }
}
