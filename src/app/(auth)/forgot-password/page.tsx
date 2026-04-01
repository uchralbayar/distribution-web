"use client"

import ForgotPasswordForm from "@/modules/users/auth/components/forgot-password/ForgotPasswordForm"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

const ForgotPasswordPage = () => {
  const router = useRouter()

  return (
    <div className="container">
      <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
        <div className="flex flex-col space-y-2 text-center">
          <span className="text-2xl font-semibold tracking-tight">Нууц үг сэргээх</span>
          <span className="text-sm text-muted-foreground">
            Бүртгэлтэй имэйл хаягаа оруулна уу, танд имэйлээр нэг удаагийн нууц үг ирэх болно.
          </span>
        </div>
        <ForgotPasswordForm onEmailSent={() => router.push("/login")} />
        <div className="text-center text-sm text-muted-foreground">
          <Link href={"/login"} className="hover:text-brand flex items-center underline underline-offset-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Буцах
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ForgotPasswordPage
