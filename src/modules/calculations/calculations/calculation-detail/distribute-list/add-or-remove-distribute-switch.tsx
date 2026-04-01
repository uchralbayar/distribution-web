import { useAddDistribute } from "./useAddDistribute"
import { useRemoveDistribute } from "./useRemoveDistribute"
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
import { Loader2Icon } from "lucide-react"
import React from "react"

interface IProps {
  calculationId: string
  distributeId: string
  distributeNumber: string
  checked: boolean
  disabled: boolean
  onSucceed: () => void
}

const AddOrRemoveDistributeSwitch: React.FC<IProps> = ({
  calculationId,
  distributeId,
  distributeNumber,
  checked,
  disabled,
  onSucceed,
}) => {
  const { isAdding, addAsync } = useAddDistribute(calculationId, distributeId)
  const { isRemoving, removeAsync } = useRemoveDistribute(calculationId, distributeId)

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
    return <Switch checked={false} onClick={handleAdd} disabled={disabled} />
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <div>
          <Switch checked={checked} disabled={disabled} />
        </div>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Та хасахдаа итгэлтэй байна уу?</AlertDialogTitle>
          <AlertDialogDescription>
            <b>{distributeNumber}</b> дугаартай пакежийг хасах гэж байна.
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

export default AddOrRemoveDistributeSwitch
