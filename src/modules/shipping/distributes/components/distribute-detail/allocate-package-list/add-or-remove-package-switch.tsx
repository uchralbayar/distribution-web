import { useAddPackage } from "../../../hooks/packages/useAddPackage"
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
import { Switch } from "@/components/ui/switch"
import { toast } from "@/components/ui/use-toast"
import { Cross2Icon } from "@radix-ui/react-icons"
import { Loader2Icon } from "lucide-react"
import React from "react"

interface IProps {
  distributeId: string
  packageId: string
  packageNumber: string
  checked: boolean
  onSucceed: () => void
}

const AddOrRemovePackageSwitch: React.FC<IProps> = ({
  distributeId,
  packageId,
  packageNumber,
  checked,
  onSucceed,
}) => {
  const { isAdding, addAsync } = useAddPackage(distributeId, packageId)
  const { isRemoving, removeAsync } = useRemovePackage(distributeId, packageId)

  const handleAdd = async () => {
    try {
      await addAsync()

      toast({
        title: "Амжилттай",
        description: "Амжилттай хуваариллаа",
      })

      onSucceed()
    } catch (error) {
      ErrorToast(error)
    }
  }

  const handleRemove = async () => {
    try {
      await removeAsync()

      toast({
        title: "Амжилттай",
        description: "Амжилттай хаслаа",
      })

      onSucceed()
    } catch (error) {
      ErrorToast(error)
    }
  }

  if (isAdding || isRemoving) {
    return (
      <Button variant="ghost">
        <Loader2Icon className="h-4 w-4 animate-spin hover:text-danger" />
      </Button>
    )
  }

  if (!checked) {
    return <Switch checked={false} onClick={handleAdd} />
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <div>
          <Switch checked={checked} />
        </div>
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
          <AlertDialogAction onClick={handleRemove}>Хасах</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export default AddOrRemovePackageSwitch
