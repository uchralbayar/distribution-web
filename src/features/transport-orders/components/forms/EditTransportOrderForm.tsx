"use client"

import useGetTransportOrderById from "../../hooks/useGetTransportOrderById"
import useUpdateTransportOrder from "../../hooks/useUpdateTransportOrder"
import { IUpdateTransportOrderRequest } from "../../types/Requests/IUpdateTransportOrderRequest"
import ErrorToast from "@/components/error-toast"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { toast } from "@/components/ui/use-toast"
import useGetDivisions from "@/features/divisions/division-list/useGetDivisions"
import React, { useState } from "react"
import { Controller, SubmitHandler, useForm } from "react-hook-form"

interface IProps {
  transportOrderId: string
  onUpdating: (isLoading: boolean) => void
  onTransportOrderUpdated: () => void
}

const EditTransportOrderForm: React.FC<IProps> = ({
  transportOrderId,
  onUpdating,
  onTransportOrderUpdated,
}) => {
  const { register, handleSubmit, control } = useForm<IUpdateTransportOrderRequest>()
  const { transportOrder, isLoading, error } = useGetTransportOrderById(transportOrderId)
  const { isUpdating, mutateAsync } = useUpdateTransportOrder(transportOrderId)
  const { isLoading: isLoadingDivision, data } = useGetDivisions()

  if (error) {
    return <div>Error message: {error.message}</div>
  }

  if (isLoading || isLoadingDivision) {
    return <div>Loading...</div>
  }

  const onSubmit: SubmitHandler<IUpdateTransportOrderRequest> = async (data) => {
    try {
      onUpdating(true)
      await mutateAsync(data)

      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })

      onTransportOrderUpdated()
    } catch (error) {
      ErrorToast(error)
    } finally {
      onUpdating(false)
    }
  }

  return (
    <form id="EditTransportOrderForm" onSubmit={handleSubmit(onSubmit)}>
      <div className="grid gap-4 py-4">
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="date" className="text-right">
            Огноо
          </Label>
          <Input
            className="col-span-3"
            type="date"
            {...register("date")}
            defaultValue={transportOrder?.date}
            disabled={isUpdating}
          />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="volume" className="text-right">
            Нийт эзэлхүүн /м3/
          </Label>
          <Input
            className="col-span-3"
            type="number"
            {...register("volume")}
            disabled={isUpdating}
            defaultValue={transportOrder?.volume}
          />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="weight" className="text-right">
            Нийт жин /тн/
          </Label>
          <Input
            className="col-span-3"
            type="number"
            {...register("weight")}
            disabled={isUpdating}
            defaultValue={transportOrder?.weight}
          />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="fromAddress" className="text-right">
            Хаанаас
          </Label>
          <Input
            className="col-span-3"
            {...register("fromAddress")}
            disabled={isUpdating}
            defaultValue={transportOrder?.fromAddress}
          />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="toAddress" className="text-right">
            Хаашаа
          </Label>
          <Input
            className="col-span-3"
            {...register("toAddress")}
            disabled={isUpdating}
            defaultValue={transportOrder?.toAddress}
          />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="significance" className="text-right">
            Ангилал
          </Label>
          <Controller
            name="significance"
            control={control}
            defaultValue={transportOrder?.significance.toString()}
            render={({ field }) => (
              <Select
                value={field.value}
                name={field.name}
                onValueChange={field.onChange}
                disabled={isUpdating}
              >
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Сонгоно уу..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="1">Яаралтай</SelectItem>
                    <SelectItem value="0">Хэвийн</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            )}
          />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="orderType" className="text-right">
            Төрөл
          </Label>
          <Controller
            name="orderType"
            control={control}
            defaultValue={transportOrder?.orderType.toString()}
            render={({ field }) => (
              <Select
                value={field.value}
                name={field.name}
                onValueChange={field.onChange}
                disabled={isUpdating}
              >
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Сонгоно уу..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="0">Менежерийн борлуулалт</SelectItem>
                    <SelectItem value="1">Онлайн худалдааны борлуулалт</SelectItem>
                    <SelectItem value="2">Байгууллагын борлуулалт</SelectItem>
                    <SelectItem value="3">Дотоод борлуулалт</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            )}
          />
        </div>
      </div>
    </form>
  )
}

export default EditTransportOrderForm
