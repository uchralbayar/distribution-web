import useCompleteCalculation from "./useCompleteCalculation"
import ErrorToast from "@/components/error-toast"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/use-toast"
import { CheckCheck, Loader2 } from "lucide-react"
import React from "react"

interface IProps {
  calculationId: string
  disabled?: boolean | undefined
  onCalculationChanged: () => void
}

const CompleteCalculationButton: React.FC<IProps> = ({ calculationId, disabled, onCalculationChanged }) => {
  const { isPending: isLoading, mutateAsync } = useCompleteCalculation(calculationId)

  const handleSubmit = async () => {
    try {
      await mutateAsync()

      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })

      onCalculationChanged()
    } catch (error) {
      ErrorToast(error)
    }
  }

  return (
    <Button onClick={handleSubmit} disabled={disabled || isLoading}>
      {isLoading ? (
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      ) : (
        <CheckCheck className="mr-2 h-4 w-4" />
      )}
      Тээврийн тооцоог дуусгах
    </Button>
  )
}

export default CompleteCalculationButton
