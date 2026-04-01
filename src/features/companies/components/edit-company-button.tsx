import { useUpdateCompany } from "../hooks/useUpdateCompany"
import { CompanyFormData } from "./forms/company-form/schema"
import { EditCompanyForm } from "./forms/edit-company-form"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import SaveButton from "@/features/infos/common/buttons/save-button"
import { EditIconButton } from "@/features/infos/common/icon-buttons/edit-icon-button"
import FormSheet from "@/features/infos/common/sheets/form-sheet"
import React, { useState } from "react"

interface IProps {
  companyId: string
  isDeleted: boolean
  onCompanyUpdated: () => void
}

const EditCompanyButton: React.FC<IProps> = ({ companyId, isDeleted, onCompanyUpdated }) => {
  const { isPending, mutateAsync } = useUpdateCompany(companyId)
  const [open, setOpen] = useState<boolean>(false)

  async function handleSubmit(data: CompanyFormData) {
    try {
      await mutateAsync(data)

      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })

      setOpen(false)
      if (onCompanyUpdated) onCompanyUpdated()
    } catch (error) {
      ErrorToast(error, ["Name", "Email", "EmployeeId", "Roles"])
    }
  }

  return (
    <>
      <EditIconButton isPending={isPending} isDeleted={isDeleted} onClick={() => setOpen(true)} />
      <FormSheet
        title="Компани засварлах"
        description="Энд компанийн мэдээлэлд өөрчлөлт оруулна уу. Дуусаад хадгалах дээр дарна уу."
        open={open}
        onOpenChange={setOpen}
        actions={<SaveButton form="CompanyForm" isPending={isPending} />}
      >
        <EditCompanyForm
          id="CompanyForm"
          companyId={companyId}
          isPending={isPending}
          onSubmit={handleSubmit}
        />
      </FormSheet>
    </>
  )
}

export default EditCompanyButton
