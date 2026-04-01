import useTransportOrderCreateShipment from "../../hooks/useTransportOrderCreateShipment"
import { ITransportOrderCreateShipmentRequest } from "../../types/Requests/ITransportOrderCreateShipmentRequest"
import ErrorToast from "@/components/error-toast"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "@/components/ui/use-toast"
import TransportSelect from "@/features/transports/components/TransportSelect"
import React from "react"
import { Controller, SubmitHandler, useForm } from "react-hook-form"

interface IProps {
  onCreating: (isLoading: boolean) => void
  onTransportOrderAddShipmentCreated: () => void
  transportOrderId: string
}

const TransortOrderNewShipmentForm: React.FC<IProps> = ({
  onCreating,
  onTransportOrderAddShipmentCreated: onTransportOrderAddShipmentCreated,
  transportOrderId,
}) => {
  const { register, handleSubmit, control } = useForm<ITransportOrderCreateShipmentRequest>()
  const { isCreating, mutateAsync } = useTransportOrderCreateShipment(transportOrderId)

  const onSubmit: SubmitHandler<ITransportOrderCreateShipmentRequest> = async (data) => {
    try {
      onCreating(true)
      await mutateAsync(data)

      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })

      onTransportOrderAddShipmentCreated()
    } catch (error) {
      ErrorToast(error)
    } finally {
      onCreating(false)
    }
  }

  return (
    <form id="TransortOrderNewShipmentForm" onSubmit={handleSubmit(onSubmit)}>
      <div className="grid gap-4 py-4">
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="time" className="text-right">
            Цаг
          </Label>
          <Input type="time" className="col-span-3" {...register("time")} disabled={isCreating} />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="volume" className="text-right">
            Эзлэхүүн/м3
          </Label>
          <Input className="col-span-3" {...register("volume")} disabled={isCreating} />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="weight" className="text-right">
            Жин/тн/
          </Label>
          <Input className="col-span-3" {...register("weight")} disabled={isCreating} />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="transportId" className="text-right">
            Тээврийн хэрэгсэл
          </Label>
          <Controller
            name="transportId"
            control={control}
            rules={{ required: true }}
            render={({ field }) => (
              <TransportSelect
                className="col-span-3 max-h-80 overflow-auto"
                name={field.name}
                value={field.value}
                onChange={field.onChange}
                disabled={isCreating}
              />
            )}
          />
        </div>
      </div>
    </form>
  )
}

export default TransortOrderNewShipmentForm
