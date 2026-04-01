import useCreateCustomer from "../../hooks/useCreateCustomer"
import { CreateCustomerType } from "../../types/create-customer-type"
import CustomerTypesChooser from "../CustomerTypesChooser"
import ErrorToast from "@/components/error-toast"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "@/components/ui/use-toast"
import AddressSelect from "@/features/addresses2/components/address-select"
import { useState } from "react"
import { Controller, SubmitHandler, useForm } from "react-hook-form"
import { TagsInput } from "react-tag-input-component"

interface IProps {
  onCreating: (isLoading: boolean) => void
  onCustomerCreated: () => void
}

const NewCustomerForm: React.FC<IProps> = ({ onCreating, onCustomerCreated }) => {
  const { register, handleSubmit, control } = useForm<CreateCustomerType>()
  const { isCreating, mutateAsync } = useCreateCustomer()
  const [selected, setSelected] = useState<string[]>([])

  const onSubmit: SubmitHandler<CreateCustomerType> = async (data) => {
    try {
      onCreating(true)
      await mutateAsync({
        ...data,
        phones: selected,
      })

      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })

      onCustomerCreated()
    } catch (error) {
      ErrorToast(error)
    } finally {
      onCreating(false)
    }
  }

  return (
    <form id="NewCustomerForm" onSubmit={handleSubmit(onSubmit)}>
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
          <Label htmlFor="parentName" className="text-right">
            Овог
          </Label>
          <Input className="col-span-3" {...register("parentName")} disabled={isCreating} />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="registryNumber" className="text-right">
            Регистрийн дугаар
          </Label>
          <Input className="col-span-3" {...register("registryNumber")} disabled={isCreating} />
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
              disabled={isCreating}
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
            rules={{ required: true }}
            render={({ field }) => (
              <CustomerTypesChooser
                values={field.value}
                setValues={field.onChange}
                className="col-span-3"
                disabled={isCreating}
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
            render={({ field }) => <AddressSelect onValueChange={field.onChange} className="col-span-3" />}
          />
        </div>
      </div>
    </form>
  )
}

export default NewCustomerForm
