"use client"

import useCreateRefund from "../../hooks/useCreateRefund"
import { ICreateRefundRequest } from "../../types/Requests/ICreateRefundRequest"
import ErrorToast from "@/components/error-toast"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "@/components/ui/use-toast"
import React, { useState } from "react"
import { SubmitHandler, useForm } from "react-hook-form"
import { TagsInput } from "react-tag-input-component"

interface IProps {
  onCreating: (isLoading: boolean) => void
  onRefundCreated: () => void
}

const NewRefundForm: React.FC<IProps> = ({ onCreating, onRefundCreated }) => {
  const { handleSubmit, register } = useForm<ICreateRefundRequest>()
  const { isCreating, mutateAsync } = useCreateRefund()
  const today = new Date().toISOString().split("T")[0]
  const [selected, setSelected] = useState<string[]>([])

  const onSubmit: SubmitHandler<ICreateRefundRequest> = async (data) => {
    try {
      onCreating(true)
      await mutateAsync({ ...data, phones: selected })

      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })

      onRefundCreated()
    } catch (error) {
      ErrorToast(error)
    } finally {
      onCreating(false)
    }
  }

  return (
    <form id="NewRefundForm" onSubmit={handleSubmit(onSubmit)}>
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
          <Label htmlFor="name" className="text-right">
            Нэр
          </Label>
          <Input className="col-span-3" {...register("name")} disabled={isCreating} />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="address" className="text-right">
            Хаяг
          </Label>
          <Input className="col-span-3" {...register("address")} disabled={isCreating} />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="phones" className="col-span-1 text-right">
            Утас
          </Label>
          <div className="col-span-3">
            <TagsInput
              value={selected}
              onChange={(e) => {
                setSelected(e)
              }}
              name="phones"
              placeHolder="Утас оруулаад Enter дарна уу"
              disabled={isCreating}
            />
          </div>
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="note" className="text-right">
            Тэмдэглэл
          </Label>
          <Input className="col-span-3" {...register("note")} disabled={isCreating} />
        </div>
      </div>
    </form>
  )
}

export default NewRefundForm
