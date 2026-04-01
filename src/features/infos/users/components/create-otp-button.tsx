import CreateButton from "../../common/buttons/create-button"
import { KeyIconButton } from "../../common/icon-buttons/key-icon-button"
import FormSheet from "../../common/sheets/form-sheet"
import { useCreateOtp } from "../hooks/useCreateOtp"
import { ViewOtpForm } from "./forms/view-otp-form"
import ErrorToast from "@/components/error-toast"
import React, { useState } from "react"

interface IProps {
  userId: string
  isDeleted: boolean
  onUpdated?: () => void
}

export const CreateOTPButton: React.FC<IProps> = ({ userId, isDeleted, onUpdated }) => {
  const { isPending, mutateAsync } = useCreateOtp(userId)
  const [open, setOpen] = useState<boolean>(false)
  const [otp, setOtp] = useState<string>("")

  async function handleSubmit() {
    try {
      const value = await mutateAsync()

      setOtp(value)

      if (onUpdated) onUpdated()
    } catch (error) {
      ErrorToast(error)
    }
  }

  return (
    <>
      <KeyIconButton isPending={isPending} isDeleted={isDeleted} onClick={() => setOpen(true)} />
      <FormSheet
        title="Нэг удаагийн нууц үг үүсгэх"
        description="Энд хэрэглэгчийн нэг удаагийн нууц үгийг үүсгэж авна уу."
        open={open}
        onOpenChange={setOpen}
        actions={<CreateButton text="Үүсгэх" isPending={isPending} onClick={handleSubmit} />}
      >
        <ViewOtpForm values={{ value: otp }} isPending={isPending} />
      </FormSheet>
    </>
  )
}
