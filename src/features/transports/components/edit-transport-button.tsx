import { useUpdateTransport } from "../hooks/useUpdateTransport"
import { EditTransportForm } from "./forms/edit-transport-form"
import { TransportFormData } from "./forms/transport-form/schema"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import SaveButton from "@/features/infos/common/buttons/save-button"
import { EditIconButton } from "@/features/infos/common/icon-buttons/edit-icon-button"
import FormSheet from "@/features/infos/common/sheets/form-sheet"
import React, { useState } from "react"

interface IProps {
  transportId: string
  isDeleted: boolean
  onTransportUpdated: () => void
}

const EditTransportButton: React.FC<IProps> = ({ transportId, isDeleted, onTransportUpdated }) => {
  const { isPending, mutateAsync } = useUpdateTransport(transportId)
  const [open, setOpen] = useState<boolean>(false)

  async function handleSubmit(data: TransportFormData) {
    try {
      await mutateAsync(data)

      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })

      setOpen(false)
      if (onTransportUpdated) onTransportUpdated()
    } catch (error) {
      ErrorToast(error, ["Name", "Email", "EmployeeId", "Roles"])
    }
  }

  return (
    <>
      <EditIconButton isPending={isPending} isDeleted={isDeleted} onClick={() => setOpen(true)} />
      <FormSheet
        title="Тээврийн хэрэгсэл засварлах"
        description="Энд тээврийн хэрэгсэлийн мэдээлэлд өөрчлөлт оруулна уу. Дуусаад хадгалах дээр дарна уу."
        open={open}
        onOpenChange={setOpen}
        actions={<SaveButton form="TransportForm" isPending={isPending} />}
      >
        <EditTransportForm
          id="TransportForm"
          transportId={transportId}
          isPending={isPending}
          onSubmit={handleSubmit}
        />
      </FormSheet>
    </>
  )
}

export default EditTransportButton
