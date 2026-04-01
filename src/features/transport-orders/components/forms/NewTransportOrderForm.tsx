"use client"

import useCreateTransportOrder from "../../hooks/useCreateTransportOrder"
import { ICreateTransportOrderRequest } from "../../types/Requests/ICreateTransportOrderRequest"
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
import React from "react"
import { Controller, SubmitHandler, useForm } from "react-hook-form"

interface IProps {
  onCreating: (isLoading: boolean) => void
  onOrderCreated: () => void
}

const NewTransportOrderForm: React.FC<IProps> = ({ onCreating, onOrderCreated }) => {
  const { handleSubmit, register, control } = useForm<ICreateTransportOrderRequest>()
  const { isCreating, mutateAsync } = useCreateTransportOrder()
  const today = new Date().toISOString().split("T")[0]
  const { isLoading, error, data } = useGetDivisions()

  if (error) {
    return <div>Error message: {error.message}</div>
  }

  if (isLoading) {
    return <div>Loading...</div>
  }
  const Option = {
    plainArray: [],
    objectArray: data,
    selectedValues: [],
  }

  const onSubmit: SubmitHandler<ICreateTransportOrderRequest> = async (data) => {
    try {
      onCreating(true)
      await mutateAsync(data)

      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })

      onOrderCreated()
    } catch (error) {
      ErrorToast(error)
    } finally {
      onCreating(false)
    }
  }

  return (
    <form id="NewOrderForm" onSubmit={handleSubmit(onSubmit)}>
      <div className="grid gap-4 py-4">
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="date" className="text-right">
            Огноо
          </Label>
          <Input
            className="col-span-3"
            type="date"
            {...register("date")}
            disabled={isCreating}
            defaultValue={today}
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
            disabled={isCreating}
            defaultValue={today}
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
            disabled={isCreating}
            defaultValue={today}
          />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="fromAddress" className="text-right">
            Хаанаас
          </Label>
          <Input className="col-span-3" {...register("fromAddress")} disabled={isCreating} />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="toAddress" className="text-right">
            Хаашаа
          </Label>
          <Input className="col-span-3" {...register("toAddress")} disabled={isCreating} />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="significance" className="text-right">
            Ангилал
          </Label>
          <Controller
            name="significance"
            control={control}
            render={({ field }) => (
              <Select name={field.name} onValueChange={field.onChange} disabled={isCreating}>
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
            render={({ field }) => (
              <Select
                name={field.name}
                value={field.value}
                onValueChange={field.onChange}
                disabled={isCreating}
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

export default NewTransportOrderForm
