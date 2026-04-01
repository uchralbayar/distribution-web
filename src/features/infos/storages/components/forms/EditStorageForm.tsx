import useStorageById from "../../hooks/useStorageById"
import useUpdateStorage from "../../hooks/useUpdateStorage"
import { IUpdateStorage } from "../../types/update-storage"
import ErrorToast from "@/components/error-toast"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { toast } from "@/components/ui/use-toast"
import DivisionSelector from "@/features/divisions/division-select/division-selector"
import React from "react"
import { Controller, SubmitHandler, useForm } from "react-hook-form"

interface IProps {
  storageId: string
  onUpdating: (isLoading: boolean) => void
  onStorageUpdated: () => void
}

const EditStorageForm: React.FC<IProps> = ({ storageId, onUpdating, onStorageUpdated }) => {
  const { data: data, isLoading, error } = useStorageById(storageId)
  const { isUpdating, mutateAsync } = useUpdateStorage()
  const { register, handleSubmit, control } = useForm<IUpdateStorage>()

  const onSubmit: SubmitHandler<IUpdateStorage> = async (data) => {
    try {
      onUpdating(true)
      await mutateAsync({ id: storageId, request: data })

      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })

      onStorageUpdated()
    } catch (error) {
      ErrorToast(error)
    } finally {
      onUpdating(false)
    }
  }

  if (error) {
    return <div>Error message: {error.message}</div>
  }

  if (isLoading) {
    return <div>Loading...</div>
  }

  return (
    <form id="EditStorageForm" onSubmit={handleSubmit(onSubmit)}>
      <div className="grid gap-4 py-4">
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="code" className="text-right">
            Код
          </Label>
          <Input
            className="col-span-3"
            {...register("code")}
            defaultValue={data.code}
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
            defaultValue={data.name}
            disabled={isUpdating}
          />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="divisionId" className="text-right">
            Салбар
          </Label>
          <Controller
            name="divisionId"
            control={control}
            rules={{ required: true }}
            defaultValue={data.divisionId}
            render={({ field }) => (
              <div className="col-span-3">
                <DivisionSelector {...field} />
              </div>
            )}
          />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="cannotBeUsedAsMovementSource" className="text-right">
            Хөдөлгөөний захиалга бэлтгэхгүй
          </Label>
          <Controller
            name="cannotBeUsedAsMovementSource"
            control={control}
            rules={{ required: true }}
            render={({ field }) => (
              <Switch
                className="col-span-3"
                checked={field.value}
                defaultChecked={data.cannotBeUsedAsMovementSource}
                onCheckedChange={field.onChange}
                disabled={isUpdating}
              />
            )}
          />
        </div>
      </div>
    </form>
  )
}

export default EditStorageForm
