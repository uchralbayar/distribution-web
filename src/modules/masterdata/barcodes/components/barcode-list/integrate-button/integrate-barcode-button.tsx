import { useIntegrateBarcodeByCode } from "../../../hooks/useIntegrateBarcodeByCode"
import IntegrateBarcodeSheet from "./integrate-barcode-sheet"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { Loader2, RefreshCw } from "lucide-react"
import React, { useState } from "react"

interface IProps {
  onBarcodeIntegrated: () => void
}

const IntegrateBarcodeButton: React.FC<IProps> = ({ onBarcodeIntegrated }) => {
  const [open, setOpen] = useState<boolean>(false)
  const { isPending: isIntegrating, mutateAsync } = useIntegrateBarcodeByCode()

  async function onSubmit(code: string) {
    try {
      await mutateAsync(code)

      toast({
        title: "Амжилттай",
        description: "Интеграци амжилттай хийлээ.",
      })

      onBarcodeIntegrated()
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
      <IntegrateBarcodeSheet
        open={open}
        isIntegrating={isIntegrating}
        setOpen={setOpen}
        onSubmit={onSubmit}
      />
    </>
  )
}

export default IntegrateBarcodeButton
