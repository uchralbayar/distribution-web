"use client"

import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import TariffForm from "@/features/tariffs/components/tariff-form/tariff-form"
import { TariffFormData } from "@/features/tariffs/components/tariff-form/tariff-form-schema"
import TariffFormSkeleton from "@/features/tariffs/components/tariff-form/tariff-form-skeleton"
import useGetTariffById from "@/features/tariffs/hooks/useGetTariffById"
import useUpdateTariff from "@/features/tariffs/hooks/useUpdateTariff"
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

const EditTariffPage = ({ params }: IProps) => {
  const { isLoading, error, data, refetch } = useGetTariffById(params.id)
  const { isUpdating, mutateAsync } = useUpdateTariff(params.id)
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
      ErrorToast(error)
    }
  }

  if (error) {
    throw new Error(error.message)
  }

  return (
    <Page className="mx-auto max-w-[30rem]">
      <PageHeader title="Тариф засварлах" showBack>
        <PageAction>
          <DiscardButton onClick={refetch} disabled={isUpdating || isLoading} />
          <SaveButton form="TariffForm" isPending={isUpdating} disabled={isLoading} />
        </PageAction>
      </PageHeader>
      <PageCard
        title="Тарифын мэдээлэл"
        description="Энд тарифын мэдээлэлд өөрчлөлт оруулна уу. Дуусаад хадгалах дээр дараарай."
      >
        {isLoading ? (
          <TariffFormSkeleton />
        ) : (
          <TariffForm
            data={{
              type: data!.type.id.toString(),
              saleType: data!.saleType.id.toString(),
              priority: data!.priority.id.toString(),
              beginDate: new Date(data!.beginDate),
              price: data!.price,
            }}
            isPending={isUpdating}
            onSubmit={handleSubmit}
          />
        )}
      </PageCard>
      <PageFooter>
        <DiscardButton onClick={refetch} disabled={isUpdating} />
        <SaveButton form="TariffForm" isPending={isUpdating} />
      </PageFooter>
    </Page>
  )
}

export default EditTariffPage
