import { useIntegrateProductBySku } from "../../../hooks/useIntegrateProductBySku"
import IntegrateProductSheet from "./integrate-product-sheet"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { Loader2, RefreshCw } from "lucide-react"
import React, { useState } from "react"

interface IProps {
  onProductIntegrated: () => void
}

const IntegrateProductButton: React.FC<IProps> = ({ onProductIntegrated }) => {
  const [open, setOpen] = useState<boolean>(false)
  const { isPending: isIntegrating, mutateAsync } = useIntegrateProductBySku()

  async function onSubmit(sku: string) {
    try {
      await mutateAsync(sku)

      toast({
        title: "Амжилттай",
        description: "Интеграци амжилттай хийлээ.",
      })

      onProductIntegrated()
      setOpen(false)
    } catch (error) {
      ErrorToast(error)
    }
  }

  return (
    <>
      {isIntegrating ? (
        <div className="flex items-center gap-2 hover:text-blue-600">
          <Loader2 className="h-5 w-5 animate-spin" />
          <span>Интеграци</span>
        </div>
      ) : (
        <div
          className="flex cursor-pointer items-center gap-2 hover:text-blue-600"
          onClick={() => setOpen(true)}
        >
          <RefreshCw className="h-5 w-5" />
          <span>Интеграци</span>
        </div>
      )}
      <IntegrateProductSheet
        open={open}
        isIntegrating={isIntegrating}
        setOpen={setOpen}
        onSubmit={onSubmit}
      />
    </>
  )
}

export default IntegrateProductButton
