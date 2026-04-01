"use client"

import { MovementsRoutes } from "../../../api-routes"
import warehouseApi from "@/lib/warehouse-api"
import { useMutation } from "@tanstack/react-query"

const differenceToResolved = async (id: string) => {
  return await warehouseApi.put(MovementsRoutes.differenceToResolved(id))
}

const differenceToApproved = async (id: string) => {
  return await warehouseApi.put(MovementsRoutes.differenceToApproved(id))
}

const differenceToCancelled = async (id: string) => {
  return await warehouseApi.put(MovementsRoutes.differenceToCancelled(id))
}

export const useDifferenceToResolved = (id: string) => {
  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationKey: ["difference-to-resolved", id],
    mutationFn: async () => {
      return await differenceToResolved(id)
    },
    retry: false,
  })

  return { isPending: isLoading, mutateAsync }
}

export const useDifferenceToApproved = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["difference-to-approved", id],
    mutationFn: async () => {
      return await differenceToApproved(id)
    },
    retry: false,
  })

  return { isLoading: isPending, mutateAsync }
}

export const useDifferenceToCancelled = (id: string) => {
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ["difference-to-approved", id],
    mutationFn: async () => {
      return await differenceToCancelled(id)
    },
    retry: false,
  })

  return { isLoading: isPending, mutateAsync }
}
