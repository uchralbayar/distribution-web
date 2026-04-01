import useCreateRegion from "../../hooks/useCreateRegion"
import { CreateRegionType } from "../../types/Requests/create-region-type"
import ErrorToast from "@/components/error-toast"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "@/components/ui/use-toast"
import { SubmitHandler, useForm } from "react-hook-form"

interface IProps {
  onCreating: (isLoading: boolean) => void
  onRegionCreated: () => void
}

const NewRegionForm: React.FC<IProps> = ({ onCreating, onRegionCreated }) => {
  const { register, handleSubmit, control } = useForm<CreateRegionType>()
  const { isCreating, mutateAsync } = useCreateRegion()

  const onSubmit: SubmitHandler<CreateRegionType> = async (data) => {
    try {
      onCreating(true)
      await mutateAsync(data)

      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })

      onRegionCreated()
    } catch (error) {
      ErrorToast(error)
    } finally {
      onCreating(false)
    }
  }

  return (
    <form id="NewRegionForm" onSubmit={handleSubmit(onSubmit)}>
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
      </div>
    </form>
  )
}

export default NewRegionForm
