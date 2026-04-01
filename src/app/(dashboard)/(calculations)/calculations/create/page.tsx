"use client"

import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import CalculationForm from "@/modules/calculations/calculations/calculation-forms/calculation-form"
import { CalculationFormData } from "@/modules/calculations/calculations/calculation-forms/calculation-form-schema"
import { useCreateCalculation } from "@/modules/calculations/calculations/create-calculation/useCreateCalculation"
import { SaveButton } from "@/shared/buttons/save-button"
import { Page } from "@/shared/page"
import { PageAction } from "@/shared/page-action"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"
import { PageFooter } from "@/shared/page-footer"
import { PageHeader } from "@/shared/page-header"
import { useRouter } from "next/navigation"

const CreateCalculationPage = () => {
  const { isCreating, createAsync } = useCreateCalculation()
  const router = useRouter()

  async function handleSubmit(data: CalculationFormData) {
    try {
      await createAsync(data)

      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })

      router.back()
    } catch (error) {
      ErrorToast(error)
    }
  }

  return (
    <Page className="mx-auto max-w-[28rem]">
      <PageHeader title="Шинэ тээврийн тооцоо бүртгэх" showBack>
        <PageAction>
          <SaveButton form="CalculationForm" isPending={isCreating} />
        </PageAction>
      </PageHeader>
      <PageContent>
        <PageCard
          title="Тээврийн тооцооны мэдээлэл"
          description="Энд шинэ тээврийн тооцооны мэдээлэл оруулна уу. Дуусаад хадгалах дээр дараарай."
        >
          <CalculationForm isPending={isCreating} onSubmit={handleSubmit} />
        </PageCard>
      </PageContent>
      <PageFooter>
        <SaveButton form="CalculationForm" isPending={isCreating} />
      </PageFooter>
    </Page>
  )
}
export default CreateCalculationPage
