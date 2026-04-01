import { useGetRefundFilterArgs, useSetRefundFilterArgs } from "../../hooks/useRefundFilterArgs"
import { IRefundFilterArgs } from "../../types/IRefundFilterArgs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import React from "react"
import { SubmitHandler, useForm } from "react-hook-form"

interface IProps {
  onChanging: (isLoading: boolean) => void
  onFilterChanged: () => void
}

const FilterRefundForm: React.FC<IProps> = ({ onChanging, onFilterChanged }) => {
  const { register, handleSubmit, control } = useForm<IRefundFilterArgs>()
  const { filterArgs, isLoading } = useGetRefundFilterArgs()
  const { isChanging, mutateAsync } = useSetRefundFilterArgs()

  const onSubmit: SubmitHandler<IRefundFilterArgs> = async (data) => {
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
    <form id="FilterRefundForm" onSubmit={handleSubmit(onSubmit)}>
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
        <div className="grid grid-cols-3 items-center space-x-2">
          <Label htmlFor="phone">Утас</Label>
          <Input
            className="col-span-2"
            {...register("phone")}
            disabled={isChanging}
            defaultValue={filterArgs.phone}
          />
        </div>
      </div>
    </form>
  )
}

export default FilterRefundForm
