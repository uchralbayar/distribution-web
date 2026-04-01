import {
  useGetTransportOrderFilterArgs,
  useSetTransportOrderFilterArgs,
} from "../../hooks/useTransportOrderFilterArgs"
import { ITransportOrderListFilterArgs } from "../../types/Responses/ITransportOrderListFilterArgs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import React from "react"
import { SubmitHandler, useForm } from "react-hook-form"

interface IProps {
  onChanging: (isLoading: boolean) => void
  onFilterChanged: () => void
}

const FilterTransportOrderForm: React.FC<IProps> = ({ onChanging, onFilterChanged }) => {
  const { register, handleSubmit, control } = useForm<ITransportOrderListFilterArgs>()
  const { filterArgs, isLoading } = useGetTransportOrderFilterArgs()
  const { isChanging, mutateAsync } = useSetTransportOrderFilterArgs()

  const onSubmit: SubmitHandler<ITransportOrderListFilterArgs> = async (data) => {
    try {
      onChanging(true)
      await mutateAsync(data)
      onFilterChanged()
    } finally {
      onChanging(false)
    }
  }

  if (isLoading) {
    return <div>Loading...</div>
  }

  return (
    <form id="FilterTransportOrderForm" onSubmit={handleSubmit(onSubmit)}>
      <div className="grid space-y-4 py-4">
        <div className="grid grid-cols-3 items-center space-x-2">
          <Label htmlFor="beginDate">Эхлэх огноо</Label>
          <Input
            className="col-span-2"
            type="date"
            {...register("beginDate")}
            defaultValue={filterArgs.beginDate}
            disabled={isChanging}
          />
        </div>
        <div className="grid grid-cols-3 items-center space-x-2">
          <Label htmlFor="endDate">Дуусах огноо</Label>
          <Input
            className="col-span-2"
            type="date"
            {...register("endDate")}
            defaultValue={filterArgs.endDate}
            disabled={isChanging}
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
            disabled={isChanging}
            defaultValue={filterArgs.volume}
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
            disabled={isChanging}
            defaultValue={filterArgs.weight}
          />
        </div>
      </div>
    </form>
  )
}

export default FilterTransportOrderForm
