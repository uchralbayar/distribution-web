import { useUpdateTransportModel } from "../hooks/useUpdateTransportModel"
import { EditTransportModelForm } from "./forms/edit-transport-form"
import { TransportModelFormData } from "./forms/transport-form/schema"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import SaveButton from "@/features/infos/common/buttons/save-button"
import { EditIconButton } from "@/features/infos/common/icon-buttons/edit-icon-button"
import FormSheet from "@/features/infos/common/sheets/form-sheet"
import React, { useState } from "react"

interface IProps {
  transportModelId: string
  isDeleted: boolean
  onTransportModelUpdated: () => void
}

const EditTransportModelButton: React.FC<IProps> = ({
  transportModelId,
  isDeleted,
  onTransportModelUpdated,
}) => {
  const { isPending, mutateAsync } = useUpdateTransportModel(transportModelId)
  const [open, setOpen] = useState<boolean>(false)

  async function handleSubmit(data: TransportModelFormData) {
    try {
      await mutateAsync(data)

      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })

      setOpen(false)
      if (onTransportModelUpdated) onTransportModelUpdated()
    } catch (error) {
      ErrorToast(error, ["Name", "Description"])
    }
  }

  return (
    <>
      <EditIconButton isPending={isPending} isDeleted={isDeleted} onClick={() => setOpen(true)} />
      <FormSheet
        title="Тээврийн хэрэгслийн төрөл засварлах"
        description="Энд тээврийн хэрэгслийн төрлийн мэдээлэлд өөрчлөлт оруулна уу. Дуусаад хадгалах дээр дарна уу."
        open={open}
        onOpenChange={setOpen}
        actions={<SaveButton form="TransportModelForm" isPending={isPending} />}
      >
        <EditTransportModelForm
          id="TransportModelForm"
          transportId={transportModelId}
          isPending={isPending}
          onSubmit={handleSubmit}
        />
      </FormSheet>
    </>
  )
}

export default EditTransportModelButton
