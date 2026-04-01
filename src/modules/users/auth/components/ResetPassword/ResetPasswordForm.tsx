"use client"

import { resetPassword } from "../../apis"
import {
  ResetPasswordFormData,
  ResetPasswordSchema,
} from "./ResetPasswordSchema"
import ErrorToast from "@/components/error-toast"
import PasswordValidationViewer from "@/components/password-validation-viewer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "@/components/ui/use-toast"
import { yupResolver } from "@hookform/resolvers/yup"
import { Loader2 } from "lucide-react"
import React, { useState } from "react"
import { SubmitHandler, useForm } from "react-hook-form"

interface IProps {
  onSaved: () => void
}

const ResetPasswordForm: React.FC<IProps> = ({ onSaved }) => {
  const [isLoading, setIsLoading] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordFormData>({
    resolver: yupResolver(ResetPasswordSchema),
  })
  const [newPassword, setNewPassword] = useState<string>("")

  const onSubmit: SubmitHandler<ResetPasswordFormData> = async (data) => {
    try {
      setIsLoading(true)
      await resetPassword(data)

      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })

      onSaved()
    } catch (error) {
      ErrorToast(error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form id="ResetPasswordForm" onSubmit={handleSubmit(onSubmit)}>
      <div className="grid gap-5">
        <div className="space-y-1">
          <Label htmlFor="newPassword">Шинэ нууц үг*</Label>
          <Input
            type="password"
            {...register("newPassword", {
              onChange(event) {
                setNewPassword(event.target.value)
              },
            })}
            disabled={isLoading}
          />
          <p className="pl-3 text-sm italic text-red-400">
            {errors.newPassword?.message}
          </p>
        </div>
        <div className="space-y-1">
          <Label htmlFor="confirmPassword">
            Шинэ нууц үгээ дахин оруулна уу*
          </Label>
          <Input
            type="password"
            {...register("confirmPassword")}
            disabled={isLoading}
          />
          <p className="pl-3 text-sm italic text-red-400">
            {errors.confirmPassword?.message}
          </p>
        </div>
        <div className="space-y-1">
          <Label htmlFor="validationViewer">
            Шинэ нууц үг дараах шаардлагыг хангасан байх ёстой
          </Label>
          <PasswordValidationViewer value={newPassword} />
        </div>
        <Button type="submit" disabled={isLoading}>
          {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Хадгалах
        </Button>
      </div>
    </form>
  )
}

export default ResetPasswordForm
