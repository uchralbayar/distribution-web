import useRegionById from "../../hooks/useRegionById"
import useUpdateRegion from "../../hooks/useUpdateRegion"
import { UpdateRegionType } from "../../types/Requests/update-region-type"
import ErrorToast from "@/components/error-toast"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "@/components/ui/use-toast"
import { SubmitHandler, useForm } from "react-hook-form"

interface IProps {
  regionId: string
  onUpdating: (isLoading: boolean) => void
  onRegionUpdated: () => void
}

const EditregionForm: React.FC<IProps> = ({ regionId, onUpdating, onRegionUpdated }) => {
  const { data: region, isLoading, error } = useRegionById(regionId)
  const { isUpdating, mutateAsync } = useUpdateRegion(regionId)
  const { register, handleSubmit } = useForm<UpdateRegionType>()

  const onSubmit: SubmitHandler<UpdateRegionType> = async (data) => {
    try {
      onUpdating(true)
      await mutateAsync(data)

      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })

      onRegionUpdated()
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
    <form id="EditRegionForm" onSubmit={handleSubmit(onSubmit)}>
      <div className="grid gap-4 py-4">
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="code" className="text-right">
            Код
          </Label>
          <Input
            className="col-span-3"
            {...register("code")}
            defaultValue={region.code}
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
            defaultValue={region.name}
            disabled={isUpdating}
          />
        </div>
      </div>
    </form>
  )
}

export default EditregionForm
