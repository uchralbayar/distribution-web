import { useRemovePackage } from "../../../hooks/packages/useRemovePackage"
import ErrorToast from "@/components/error-toast"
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
import { Cross2Icon } from "@radix-ui/react-icons"
import { Loader2Icon } from "lucide-react"
import React from "react"

interface IProps {
  distributeId: string
  packageId: string
  packageNumber: string
  onSucceed: () => void
}

const RemovePackageButton: React.FC<IProps> = ({ distributeId, packageId, packageNumber, onSucceed }) => {
  const { isRemoving, removeAsync } = useRemovePackage(distributeId, packageId)

  const handleSubmit = async () => {
    try {
      await removeAsync()

      toast({
        title: "Амжилттай",
        description: "Амжилттай устгалаа",
      })

      onSucceed()
    } catch (error) {
      ErrorToast(error)
    }
  }

  if (isRemoving) {
    return (
      <Button variant="ghost">
        <Loader2Icon className="h-4 w-4 animate-spin hover:text-danger" />
      </Button>
    )
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger>
        <Button variant="ghost">
          <Cross2Icon className="h-4 w-4 hover:text-danger" />
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Та хасахдаа итгэлтэй байна уу?</AlertDialogTitle>
          <AlertDialogDescription>
            <b>{packageNumber}</b> дугаартай пакежийг хасах гэж байна.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Үгүй</AlertDialogCancel>
          <AlertDialogAction onClick={handleSubmit}>Хасах</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export default RemovePackageButton
