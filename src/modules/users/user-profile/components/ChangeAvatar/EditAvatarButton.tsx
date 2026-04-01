"use client"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/use-toast"
import { Edit } from "lucide-react"
import dynamic from "next/dynamic"
import React, { useState } from "react"

const AvatarEdit = dynamic(() => import("react-avatar-edit"), { ssr: false })

interface IProps {
  onChoosed: (preview?: string) => void
}

const EditAvatarButton: React.FC<IProps> = ({ onChoosed }) => {
  const [open, setOpen] = useState<boolean>(false)
  const [preview, setPreview] = useState<string | undefined>()

  const handleOpen = () => {
    setOpen(true)
    setPreview(undefined)
  }

  const handleSubmit = () => {
    console.log("edit preview:", preview)
    if (!preview) {
      toast({
        title: "Анхааруулга",
        description: "Зураг сонгоогүй байна!",
        variant: "destructive",
      })
      return
    }

    setOpen(false)
    onChoosed(preview)
  }

  return (
    <>
      <div
        className="flex cursor-pointer items-center gap-2 hover:text-orange-400"
        onClick={handleOpen}
      >
        <Edit className="h-5 w-5" />
        <span>Зураг солих</span>
      </div>
      <AlertDialog open={open} onOpenChange={(value) => setOpen(value)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Зураг сонгох</AlertDialogTitle>
            <AlertDialogDescription>
              Энд зурагаа сонгож тохируулна уу.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="flex items-center justify-center">
            <AvatarEdit
              width={390}
              height={295}
              onCrop={(value) => setPreview(value)}
              onClose={() => setPreview(undefined)}
              labelStyle={{ color: "gray", cursor: "pointer" }}
            />
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel>Үгүй</AlertDialogCancel>
            <Button onClick={handleSubmit}>Болсон</Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}

export default EditAvatarButton
