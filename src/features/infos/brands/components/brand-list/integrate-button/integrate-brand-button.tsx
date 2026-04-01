import { useIntegrateBrandBy } from "../../../hooks/useIntegrateBrandBy"
import { IntegrateBrandData } from "./integrate-brand-form-schema"
import IntegrateBrandSheet from "./integrate-brand-sheet"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { Loader2, RefreshCw } from "lucide-react"
import React, { useState } from "react"

interface IProps {
  onBrandIntegrated: () => void
}

const IntegrateBrandButton: React.FC<IProps> = ({ onBrandIntegrated }) => {
  const [open, setOpen] = useState<boolean>(false)
  const { isIntegrating, mutateAsync } = useIntegrateBrandBy()

  async function onSubmit(request: IntegrateBrandData) {
    try {
      await mutateAsync(request)

      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })

      onBrandIntegrated()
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
      <IntegrateBrandSheet
        open={open}
        isIntegrating={isIntegrating}
        setOpen={setOpen}
        onSubmit={onSubmit}
      />
    </>
  )
}

export default IntegrateBrandButton
