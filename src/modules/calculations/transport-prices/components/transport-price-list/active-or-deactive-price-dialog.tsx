import { usePriceStatusUpdateAction } from "../../hooks/usePriceActions"
import { Switch } from "@/components/ui/switch"
import { BaseDialog } from "@/shared/dialogs/base-dialog"

interface Props {
  id: string
  isActive: boolean
}

export default function ActiveOrDeactivatePriceDialog({ id, isActive }: Readonly<Props>) {
  const url = `/tariffs/${id}/${isActive ? "deactivate" : "activate"}`
  const { onSubmit } = usePriceStatusUpdateAction(url)

  return (
    <BaseDialog
      title={isActive ? "Идэвхгүй болгох" : "Идэвхжүүлэх"}
      onAction={onSubmit}
      message={
        <p>
          {isActive
            ? "Та үнэлгээг идэвхгүй болгох  гэж байна. Үүнийг хийхдээ итгэлтэй байна уу?"
            : "Та үнэлгээг идэвхжүүлэх гэж байна. Үүнийг хийхдээ итгэлтэй байна уу?"}
        </p>
      }
    >
      <div>
        <Switch key={id} checked={isActive} className="" />
      </div>
    </BaseDialog>
  )
}
