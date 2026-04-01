import useCustomerById from "../../hooks/useCustomerById"
import useUpdateCustomer from "../../hooks/useUpdateCustomer"
import { UpdateCustomerType } from "../../types/update-customer-type"
import CustomerTypesChooser from "../CustomerTypesChooser"
import ErrorToast from "@/components/error-toast"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "@/components/ui/use-toast"
import AddressSelect from "@/features/addresses2/components/address-select"
import { useEffect, useState } from "react"
import { Controller, SubmitHandler, useForm } from "react-hook-form"
import { TagsInput } from "react-tag-input-component"

interface IProps {
  customerId: string
  onUpdating: (isLoading: boolean) => void
  onCustomerUpdated: () => void
}

const EditCustomerForm: React.FC<IProps> = ({ customerId, onUpdating, onCustomerUpdated }) => {
  const { data: customer, isLoading, error } = useCustomerById(customerId)
  const { isUpdating, mutateAsync } = useUpdateCustomer()
  const { register, handleSubmit, control } = useForm<UpdateCustomerType>()
  const [selected, setSelected] = useState<string[]>([])

  useEffect(() => {
    setSelected(customer?.phones ?? [])
  }, [customer])

  const onSubmit: SubmitHandler<UpdateCustomerType> = async (data) => {
    try {
      onUpdating(true)
      await mutateAsync({
        id: customerId,
        request: {
          ...data,
          phones: selected,
        },
      })

      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })

      onCustomerUpdated()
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
    <form id="EditCustomerForm" onSubmit={handleSubmit(onSubmit)}>
      <div className="grid gap-4 py-4">
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="code" className="text-right">
            Код
          </Label>
          <Input
            className="col-span-3"
            {...register("code")}
            defaultValue={customer.code}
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
            defaultValue={customer.name}
            disabled={isUpdating}
          />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="parentName" className="text-right">
            Овог
          </Label>
          <Input
            className="col-span-3"
            {...register("parentName")}
            defaultValue={customer.parentName}
            disabled={isUpdating}
          />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="registryNumber" className="text-right">
            Регистрийн дугаар
          </Label>
          <Input
            className="col-span-3"
            {...register("registryNumber")}
            defaultValue={customer.registryNumber}
            disabled={isUpdating}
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
              placeHolder="Дугаар оруулаад Enter дарна уу!!!"
              disabled={isUpdating}
            />
          </div>
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="types" className="text-right">
            Төрөл
          </Label>
          <Controller
            name="types"
            control={control}
            defaultValue={customer.types}
            render={({ field }) => (
              <CustomerTypesChooser
                values={field.value}
                setValues={field.onChange}
                className="col-span-3"
                disabled={isUpdating}
              />
            )}
          />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="address" className="text-right">
            Хаяг
          </Label>
          <Controller
            name="address"
            control={control}
            render={({ field }) => (
              <AddressSelect
                defaultValue={customer.address}
                onValueChange={field.onChange}
                className="col-span-3"
              />
            )}
          />
        </div>
      </div>
    </form>
  )
}

export default EditCustomerForm
