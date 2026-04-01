"use client"

import useGetRefundById from "../../hooks/useGetRefundById"
import useUpdateRefund from "../../hooks/useUpdateRefund"
import { IUpdateRefundRequest } from "../../types/Requests/IUpdateRefundRequest"
import ErrorToast from "@/components/error-toast"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "@/components/ui/use-toast"
import React, { useEffect, useState } from "react"
import { SubmitHandler, useForm } from "react-hook-form"
import { TagsInput } from "react-tag-input-component"

interface IProps {
  refundId: string
  onUpdating: (isLoading: boolean) => void
  onRefundUpdated: () => void
}

const EditRefundForm: React.FC<IProps> = ({ refundId, onUpdating, onRefundUpdated }) => {
  const { register, handleSubmit } = useForm<IUpdateRefundRequest>()
  const { refund, isLoading, error } = useGetRefundById(refundId)
  const { isUpdating, mutateAsync } = useUpdateRefund(refundId)
  const [selected, setSelected] = useState<string[]>([])

  useEffect(() => {
    setSelected(refund?.phones ?? [])
  }, [refund])

  if (error) {
    return <div>Error message: {error.message}</div>
  }

  if (isLoading) {
    return <div>Loading...</div>
  }

  const onSubmit: SubmitHandler<IUpdateRefundRequest> = async (data) => {
    try {
      onUpdating(true)
      await mutateAsync({ ...data, phones: selected })

      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })

      onRefundUpdated()
    } catch (error) {
      ErrorToast(error)
    } finally {
      onUpdating(false)
    }
  }

  return (
    <form id="EditRefundForm" onSubmit={handleSubmit(onSubmit)}>
      <div className="grid gap-4 py-4">
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="date" className="text-right">
            Огноо
          </Label>
          <Input
            className="col-span-3"
            type="date"
            {...register("date")}
            defaultValue={refund?.date}
            disabled={isUpdating}
          />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="name" className="text-right">
            Нэр
          </Label>
          <Input
            className="col-span-3"
            {...register("name")}
            disabled={isUpdating}
            defaultValue={refund?.name}
          />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="address" className="text-right">
            Хаяг
          </Label>
          <Input
            className="col-span-3"
            {...register("address")}
            disabled={isUpdating}
            defaultValue={refund?.address}
          />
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
              disabled={isUpdating}
            />
          </div>
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="note" className="text-right">
            Тэмдэглэл
          </Label>
          <Input
            className="col-span-3"
            {...register("note")}
            disabled={isUpdating}
            defaultValue={refund?.note}
          />
        </div>
      </div>
    </form>
  )
}

export default EditRefundForm
