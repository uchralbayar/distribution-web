"use client"

import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import TariffForm from "@/features/tariffs/components/tariff-form/tariff-form"
import { TariffFormData } from "@/features/tariffs/components/tariff-form/tariff-form-schema"
import useCreateTariff from "@/features/tariffs/hooks/useCreateTariff"
import { SaveButton } from "@/shared/buttons/save-button"
import { Page } from "@/shared/page"
import { PageAction } from "@/shared/page-action"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"
import { PageFooter } from "@/shared/page-footer"
import { PageHeader } from "@/shared/page-header"
import { useRouter } from "next/navigation"

const CreateTariffPage = () => {
  const { isCreating, mutateAsync } = useCreateTariff()
  const router = useRouter()

  async function handleSubmit(data: TariffFormData) {
    try {
      await mutateAsync(data)

      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })

      router.back()
    } catch (error) {
      ErrorToast(error, ["Price"])
    }
  }

  return (
    <Page className="mx-auto max-w-[28rem]">
      <PageHeader title="Шинэ тариф бүртгэх" showBack>
        <PageAction>
          <SaveButton form="TariffForm" isPending={isCreating} />
        </PageAction>
      </PageHeader>
      <PageContent>
        <PageCard
          title="Тарифын мэдээлэл"
          description="Энд шинэ тарифын мэдээлэл оруулна уу. Дуусаад хадгалах дээр дараарай."
        >
          <TariffForm isPending={isCreating} onSubmit={handleSubmit} />
        </PageCard>
      </PageContent>
      <PageFooter>
        <SaveButton form="TariffForm" isPending={isCreating} />
      </PageFooter>
    </Page>
  )
}
export default CreateTariffPage
