import useCreateStorage from "../../hooks/useCreateStorage"
import { ICreateStorage } from "../../types/create-storage"
import ErrorToast from "@/components/error-toast"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { toast } from "@/components/ui/use-toast"
import DivisionSelector from "@/features/divisions/division-select/division-selector"
import React from "react"
import { Controller, SubmitHandler, useForm } from "react-hook-form"

interface IProps {
  onCreating: (isLoading: boolean) => void
  onStorageCreated: () => void
}

const NewStorageForm: React.FC<IProps> = ({ onCreating, onStorageCreated }) => {
  const { register, handleSubmit, control } = useForm<ICreateStorage>()
  const { isCreating, mutateAsync } = useCreateStorage()

  const onSubmit: SubmitHandler<ICreateStorage> = async (data) => {
    try {
      onCreating(true)
      await mutateAsync(data)

      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })

      onStorageCreated()
    } catch (error) {
      ErrorToast(error)
    } finally {
      onCreating(false)
    }
  }

  return (
    <form id="NewStorageForm" onSubmit={handleSubmit(onSubmit)}>
      <div className="grid gap-4 py-4">
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="code" className="text-right">
            Код
          </Label>
          <Input className="col-span-3" {...register("code")} disabled={isCreating} />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="name" className="text-right">
            Нэр
          </Label>
          <Input className="col-span-3" {...register("name")} disabled={isCreating} />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="divisionId" className="text-right">
            Салбар
          </Label>
          <Controller
            name="divisionId"
            control={control}
            rules={{ required: true }}
            render={({ field }) => <DivisionSelector {...field} className="col-span-3" />}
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
                onCheckedChange={field.onChange}
                disabled={isCreating}
              />
            )}
          />
        </div>
      </div>
    </form>
  )
}

export default NewStorageForm
