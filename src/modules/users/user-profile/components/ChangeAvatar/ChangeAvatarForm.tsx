"use client"

import useChangeAvatar from "../../hooks/useChangeAvatar"
import DeleteAvatarButton from "./DeleteAvatarButton"
import EditAvatarButton from "./EditAvatarButton"
import ErrorToast from "@/components/error-toast"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { toast } from "@/components/ui/use-toast"
import { useSession } from "next-auth/react"
import React, { useEffect, useState } from "react"

interface IProps {
  onChanging: (isLoading: boolean) => void
}

const ChangeAvatarForm: React.FC<IProps> = ({ onChanging }) => {
  const { data: session } = useSession()
  const [avatarUrl, setAvatarUrl] = useState<string | undefined>()

  useEffect(() => {
    setAvatarUrl(session?.user.avatarUrl)
  }, [session])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    try {
      e.preventDefault()

      onChanging(true)
      // await mutateAsync(avatarUrl)

      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })
    } catch (error) {
      ErrorToast(error)
    } finally {
      onChanging(false)
    }
  }

  return (
    <form
      id="ChangeAvatarForm"
      className="flex flex-col items-center justify-center gap-10 p-10 xl:flex-row"
      onSubmit={handleSubmit}
    >
      <div className="flex w-72 flex-col items-center gap-4 xl:pt-5">
        <Avatar className="h-32 w-32 ring-2 ring-gray-600 ring-offset-2">
          <AvatarImage src={avatarUrl} alt="User image" />
          <AvatarFallback>{session?.user.firstName.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="pl-3 md:pl-5">
          <div className="text-base font-semibold">
            {session?.user.firstName} {session?.user.lastName}
          </div>
          <div className="font-normal text-gray-500">{session?.user.email}</div>
        </div>
      </div>
      <div className="space-y-4">
        <div className="flex flex-col items-center gap-4">
          <EditAvatarButton onChoosed={(preview) => setAvatarUrl(preview)} />
          <DeleteAvatarButton onDeleted={() => setAvatarUrl(undefined)} disabled={!avatarUrl} />
        </div>
      </div>
    </form>
  )
}

export default ChangeAvatarForm
