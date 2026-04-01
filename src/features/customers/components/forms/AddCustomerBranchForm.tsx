import useAddCustomerBranch from "../../hooks/useAddCustomerBranch"
import { IAddBranchRequest } from "../../types/Requests/add-branch-request"
import ErrorToast from "@/components/error-toast"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "@/components/ui/use-toast"
import AddressSelect from "@/features/addresses2/components/address-select"
import RegionSelect from "@/features/regions/components/RegionSelect"
import { Controller, SubmitHandler, useForm } from "react-hook-form"

interface IProps {
  customerId: string
  onCreating: (isLoading: boolean) => void
  onBranchCreated: () => void
}

const AddCustomerBranchForm: React.FC<IProps> = ({ customerId, onCreating, onBranchCreated }) => {
  const { register, handleSubmit, control } = useForm<IAddBranchRequest>()
  const { isCreating, mutateAsync } = useAddCustomerBranch(customerId)

  const onSubmit: SubmitHandler<IAddBranchRequest> = async (data) => {
    try {
      onCreating(true)
      await mutateAsync(data)

      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })

      onBranchCreated()
    } catch (error) {
      ErrorToast(error)
    } finally {
      onCreating(false)
    }
  }

  return (
    <form id="AddCustomerBranchForm" onSubmit={handleSubmit(onSubmit)}>
      <div className="grid gap-4 py-4">
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="name" className="text-right">
            Нэр
          </Label>
          <Input className="col-span-3" type="text" {...register("name")} disabled={isCreating} />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="address" className="text-right">
            Хаяг
          </Label>
          <Controller
            name="address"
            control={control}
            render={({ field }) => <AddressSelect onValueChange={field.onChange} className="col-span-3" />}
          />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="regionId" className="text-right">
            Бүсчлэл
          </Label>
          <Controller
            name="regionId"
            control={control}
            render={({ field }) => (
              <RegionSelect
                value={field.value}
                name={field.name}
                onChange={field.onChange}
                disabled={isCreating}
                className="col-span-3 max-h-80 overflow-auto"
              />
            )}
          />
        </div>
      </div>
    </form>
  )
}

export default AddCustomerBranchForm
