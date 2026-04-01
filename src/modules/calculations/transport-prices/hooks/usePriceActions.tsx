import { keys } from "../api-routes"
import { TransportPriceFormData } from "../types/form"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import api from "@/lib/api"
import { useMutation, useQueryClient } from "@tanstack/react-query"

export function useCreatePriceAction(onSuccess: () => void) {
  const queryClient = useQueryClient()
  const { isPending, mutateAsync } = useMutation({
    mutationKey: keys.create,
    mutationFn: async (request: TransportPriceFormData) => api.post("/tariffs", request),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: keys.list })
      toast({ title: "Амжилттай", description: "Тээврийн тариф амжилттай бүртгэгдлээ." })
      onSuccess()
    },
    retry: false,
  })

  async function handleSubmit(data: TransportPriceFormData) {
    try {
      await mutateAsync(data)
    } catch (error) {
      ErrorToast(error)
    }
  }

  return { isPending, handleSubmit }
}

export function useUpdatePriceAction(onSuccess: () => void) {
  const queryClient = useQueryClient()

  const { isPending, mutateAsync: editMutateAsync } = useMutation({
    mutationKey: keys.edit,
    mutationFn: async (request: TransportPriceFormData) => api.put(`/tariffs/${request.id}`, request),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: keys.list })
      toast({ title: "Амжилттай", description: "Тээврийн тариф амжилттай засагдлаа." })
      onSuccess()
    },
    retry: false,
  })

  async function editSubmit(data: TransportPriceFormData) {
    try {
      await editMutateAsync(data)
    } catch (error) {
      ErrorToast(error)
    }
  }

  return { isPending, editSubmit }
}

export function usePriceStatusUpdateAction(url: string) {
  const queryClient = useQueryClient()

  const { mutateAsync } = useMutation({
    mutationKey: keys.statusUpdate,
    mutationFn: async () => api.put(url),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: keys.list })
      toast({ title: "Амжилттай", description: "Тээврийн төлөв амжилттай шинэчлэгдлээ." })
    },
    retry: false,
  })

  async function onSubmit() {
    try {
      await mutateAsync()
    } catch (error) {
      ErrorToast(error)
    }
  }

  return { onSubmit }
}
