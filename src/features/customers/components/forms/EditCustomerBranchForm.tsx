import useBranchById from "../../hooks/useBranchById"
import useUpdateCustomerBranch from "../../hooks/useUpdateCustomerBranch"
import { UpdateBranchRequest } from "../../types/Requests/update-branch-request"
import { ICustomerAddressType } from "../../types/Responses/customer-address-type"
import ErrorToast from "@/components/error-toast"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "@/components/ui/use-toast"
import AddressSelect from "@/features/addresses2/components/address-select"
import RegionSelect from "@/features/regions/components/RegionSelect"
import { Controller, SubmitHandler, useForm } from "react-hook-form"

interface IProps {
  customerId: string
  branches: ICustomerAddressType
  onUpdating: (isLoading: boolean) => void
  onBranchUpdated: () => void
}

const EditCustomerBranchForm: React.FC<IProps> = ({
  customerId,
  branches,
  onUpdating,
  onBranchUpdated,
}) => {
  const { data: branch, isLoading, error } = useBranchById(customerId, branches.id)
  const { isUpdating, mutateAsync } = useUpdateCustomerBranch(customerId, branches.id)
  const { register, handleSubmit, control } = useForm<UpdateBranchRequest>()

  const onSubmit: SubmitHandler<UpdateBranchRequest> = async (data) => {
    try {
      onUpdating(true)
      await mutateAsync(data)

      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })

      onBranchUpdated()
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
    <form id="EditCustomerBranchForm" onSubmit={handleSubmit(onSubmit)}>
      <div className="grid gap-4 py-4">
        <div className="grid grid-cols-5 items-center gap-4">
          <Label htmlFor="name" className="text-right">
            Нэр
          </Label>
          <Input
            className="col-span-4"
            type="text"
            {...register("name")}
            defaultValue={branch?.name}
            disabled={isUpdating}
          />
        </div>
        <div className="grid grid-cols-5 items-center gap-4">
          <Label htmlFor="address" className="text-right">
            Хаяг
          </Label>
          <Controller
            name="address"
            control={control}
            render={({ field }) => (
              <AddressSelect
                defaultValue={branch.address}
                onValueChange={field.onChange}
                className="col-span-4"
              />
            )}
          />
        </div>
        <div className="grid grid-cols-5 items-center gap-4">
          <Label htmlFor="regionId" className="text-right">
            Бүсчлэл
          </Label>
          <Controller
            name="regionId"
            control={control}
            defaultValue={branch.regionId}
            render={({ field }) => (
              <RegionSelect
                value={field.value}
                name={field.name}
                onChange={field.onChange}
                disabled={isUpdating}
                className="col-span-4 max-h-80 overflow-auto"
              />
            )}
          />
        </div>
      </div>
    </form>
  )
}

export default EditCustomerBranchForm
