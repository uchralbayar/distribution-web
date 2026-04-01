"use client"

import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { useGetCalculationById } from "@/modules/calculations/calculations/calculation-detail/useGetCalculationById"
import CalculationForm from "@/modules/calculations/calculations/calculation-forms/calculation-form"
import { CalculationFormData } from "@/modules/calculations/calculations/calculation-forms/calculation-form-schema"
import CalculationFormSkeleton from "@/modules/calculations/calculations/calculation-forms/calculation-form-skeleton"
import { useUpdateCalculation } from "@/modules/calculations/calculations/update-calculation/useUpdateCalculation"
import { DiscardButton } from "@/shared/buttons/discard-button"
import { SaveButton } from "@/shared/buttons/save-button"
import { Page } from "@/shared/page"
import { PageAction } from "@/shared/page-action"
import { PageCard } from "@/shared/page-card"
import { PageFooter } from "@/shared/page-footer"
import { PageHeader } from "@/shared/page-header"
import { useRouter } from "next/navigation"

interface IProps {
  params: { id: string }
}

const EditCalculationPage = ({ params }: IProps) => {
  const { isLoading, error, data, refetch } = useGetCalculationById(params.id)
  const { isUpdating, updateAsync } = useUpdateCalculation(params.id)
  const router = useRouter()

  async function handleSubmit(data: CalculationFormData) {
    try {
      await updateAsync(data)

      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })

      router.back()
    } catch (error) {
      ErrorToast(error)
    }
  }

  if (error) {
    throw new Error(error.message)
  }

  return (
    <Page className="mx-auto max-w-[30rem]">
      <PageHeader title="Тээврийн тооцоо засварлах" showBack>
        <PageAction>
          <DiscardButton onClick={refetch} disabled={isUpdating || isLoading} />
          <SaveButton form="CalculationForm" isPending={isUpdating} disabled={isLoading} />
        </PageAction>
      </PageHeader>
      <PageCard
        title="Тээврийн тооцооны мэдээлэл"
        description="Энд тээврийн тооцооны  мэдээлэлд өөрчлөлт оруулна уу. Дуусаад хадгалах дээр дараарай."
      >
        {isLoading ? (
          <CalculationFormSkeleton />
        ) : (
          <CalculationForm
            data={{
              date: new Date(data!.date),
              description: data!.description,
            }}
            isPending={isUpdating}
            onSubmit={handleSubmit}
          />
        )}
      </PageCard>
      <PageFooter>
        <DiscardButton onClick={refetch} disabled={isUpdating} />
        <SaveButton form="CalculationForm" isPending={isUpdating} />
      </PageFooter>
    </Page>
  )
}
export default EditCalculationPage
