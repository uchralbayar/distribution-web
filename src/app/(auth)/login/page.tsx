"use client"

import LoginForm from "@/modules/users/auth/components/login/LoginForm"
import Link from "next/link"
import { useRouter } from "next/navigation"

const LoginPage = () => {
  const router = useRouter()

  return (
    <div className="container">
      <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
        <div className="flex flex-col space-y-2 text-center">
          <span className="text-2xl font-semibold tracking-tight">Тавтай морилно уу</span>
          <span className="text-sm text-muted-foreground">
            Системд нэвтрэхийн тулд бүртгэлтэй имэйл, нууц үгээ оруулна уу
          </span>
        </div>
        <LoginForm onLogged={(isOTP) => router.push(isOTP ? "/reset-password" : "/")} />
        <div className="text-center text-sm text-muted-foreground">
          <Link href={"/forgot-password"} className="hover:text-brand underline underline-offset-4">
            Та нууц үгээ мартсан уу? Нууц үг сэргээх
          </Link>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
