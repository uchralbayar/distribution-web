import { useIntegrateCategoryBy } from "../../../hooks/useIntegrateCategoryBy"
import { IntegrateCategoryData } from "./integrate-brand-form-schema"
import IntegrateCategorySheet from "./integrate-category-sheet"
import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { Loader2, RefreshCw } from "lucide-react"
import React, { useState } from "react"

interface IProps {
  onCategoryIntegrated: () => void
}

const IntegrateCategoryButton: React.FC<IProps> = ({ onCategoryIntegrated }) => {
  const [open, setOpen] = useState<boolean>(false)
  const { isIntegrating, mutateAsync } = useIntegrateCategoryBy()

  async function onSubmit(request: IntegrateCategoryData) {
    try {
      await mutateAsync(request)

      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })

      onCategoryIntegrated()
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
      <IntegrateCategorySheet
        open={open}
        isIntegrating={isIntegrating}
        setOpen={setOpen}
        onSubmit={onSubmit}
      />
    </>
  )
}

export default IntegrateCategoryButton
