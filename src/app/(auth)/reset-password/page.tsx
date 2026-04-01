"use client"

import ResetPasswordForm from "@/modules/users/auth/components/ResetPassword/ResetPasswordForm"
import { useRouter } from "next/navigation"

const ResetPasswordPage = () => {
  const router = useRouter()

  return (
    <div className="container">
      <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
        <div className="flex flex-col space-y-2 text-center">
          <span className="text-2xl font-semibold tracking-tight">Нууц үг солих</span>
          <span className="text-sm text-muted-foreground">
            Нэг удаагийн нууц үг ашиглан нэвтэрсэн байна. Шинэ нууц үг тохируулж хадгална уу.
          </span>
        </div>
        <ResetPasswordForm onSaved={() => router.push("/")} />
      </div>
    </div>
  )
}

export default ResetPasswordPage
