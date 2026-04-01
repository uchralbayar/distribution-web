"use client"

import { changePassword } from "../../apis"
import useChangePassword from "../../hooks/useChangePassword"
import { ChangePasswordFormData, ChangePasswordSchema } from "./ChangePasswordSchema"
import ErrorToast from "@/components/error-toast"
import PasswordValidationViewer from "@/components/password-validation-viewer"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "@/components/ui/use-toast"
import { yupResolver } from "@hookform/resolvers/yup"
import React, { useState } from "react"
import { SubmitHandler, useForm } from "react-hook-form"

interface IProps {
  onChanging: (isLoading: boolean) => void
}

const ChangePasswordForm: React.FC<IProps> = ({ onChanging }) => {
  const { isChanging, mutateAsync } = useChangePassword()
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ChangePasswordFormData>({
    resolver: yupResolver(ChangePasswordSchema),
  })
  const [newPassword, setNewPassword] = useState<string>("")

  const onSubmit: SubmitHandler<ChangePasswordFormData> = async (data) => {
    try {
      onChanging(true)
      await mutateAsync(data)

      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })

      reset()
      setNewPassword("")
    } catch (error) {
      ErrorToast(error)
    } finally {
      onChanging(false)
    }
  }

  return (
    <form id="ChangePasswordForm" onSubmit={handleSubmit(onSubmit)}>
      <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:gap-16">
        <div className="grid gap-5 md:grid-cols-2 xl:w-2/3 xl:flex-auto">
          <div className="space-y-1">
            <Label htmlFor="password">Нууц үг*</Label>
            <Input type="password" {...register("password")} disabled={isChanging} />
            <p className="pl-3 text-sm italic text-red-400">{errors.password?.message}</p>
          </div>
          <div></div>
          <div className="space-y-1">
            <Label htmlFor="newPassword">Шинэ нууц үг*</Label>
            <Input
              type="password"
              {...register("newPassword", {
                onChange(event) {
                  setNewPassword(event.target.value)
                },
              })}
              disabled={isChanging}
            />
            <p className="pl-3 text-sm italic text-red-400">{errors.newPassword?.message}</p>
          </div>
          <div className="space-y-1">
            <Label htmlFor="confirmPassword">Шинэ нууц үгээ дахин оруулна уу*</Label>
            <Input type="password" {...register("confirmPassword")} disabled={isChanging} />
            <p className="pl-3 text-sm italic text-red-400">{errors.confirmPassword?.message}</p>
          </div>
        </div>
        <div className="flex-auto space-y-1 xl:w-1/3">
          <Label htmlFor="validationViewer">Шинэ нууц үг дараах шаардлагыг хангасан байх ёстой</Label>
          <PasswordValidationViewer value={newPassword} />
        </div>
      </div>
    </form>
  )
}

export default ChangePasswordForm
