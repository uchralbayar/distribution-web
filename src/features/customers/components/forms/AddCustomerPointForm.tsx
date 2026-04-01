import useAddCustomerPoint from "../../hooks/useAddCustomerPoint"
import { IAddCustomerPoint } from "../../types/add-customer-point"
import ErrorToast from "@/components/error-toast"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "@/components/ui/use-toast"
import React, { useState } from "react"
import { SubmitHandler, useForm, Controller } from "react-hook-form"

interface IProps {
  customerId: string
  onAdding: (isLoading: boolean) => void
  onCustomerPointAdded: () => void
}

const AddCustomerPointForm: React.FC<IProps> = ({
  customerId,
  onAdding: onCreating,
  onCustomerPointAdded,
}) => {
  const { register, handleSubmit, control } = useForm<IAddCustomerPoint>()
  const { isCreating, mutateAsync } = useAddCustomerPoint()

  const onSubmit: SubmitHandler<IAddCustomerPoint> = async (data) => {
    try {
      onCreating(true)
      await mutateAsync({ id: customerId, request: data })

      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })

      onCustomerPointAdded()
    } catch (error) {
      ErrorToast(error)
    } finally {
      onCreating(false)
    }
  }

  return (
    <form id="AddCustomerPointForm" onSubmit={handleSubmit(onSubmit)}>
      <div className="grid gap-4 py-4">
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="name" className="text-right">
            Байршлийн нэр
          </Label>
          <Input className="col-span-3" {...register("name")} disabled={isCreating} />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="longitude" className="text-right">
            Уртраг
          </Label>
          <Input className="col-span-3" {...register("longitude")} disabled={isCreating} />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="latitude" className="text-right">
            Өргөрөг
          </Label>
          <Input className="col-span-3" {...register("latitude")} disabled={isCreating} />
        </div>
      </div>
    </form>
  )
}

export default AddCustomerPointForm
