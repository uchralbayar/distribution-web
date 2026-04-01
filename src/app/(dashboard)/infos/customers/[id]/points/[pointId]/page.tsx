"use client"

import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { PointForm } from "@/features/infos/points/components/point-form/point-form"
import { PointFormData } from "@/features/infos/points/components/point-form/point-form-schema"
import PointFormSkeleton from "@/features/infos/points/components/point-form/point-form-skeleton"
import { useGetPointById } from "@/features/infos/points/hooks/useGetPointById"
import { useUpdatePoint } from "@/features/infos/points/hooks/useUpdatePoint"
import { DiscardButton } from "@/shared/buttons/discard-button"
import { SaveButton } from "@/shared/buttons/save-button"
import { Page } from "@/shared/page"
import { PageAction } from "@/shared/page-action"
import { PageCard } from "@/shared/page-card"
import { PageFooter } from "@/shared/page-footer"
import { PageHeader } from "@/shared/page-header"
import { useRouter } from "next/navigation"

interface IProps {
  params: { id: string; pointId: string }
}

const EditCustomerPointPage = ({ params }: IProps) => {
  const { isLoading, error, data, refetch } = useGetPointById(params.pointId)
  const { isUpdating, updateAsync } = useUpdatePoint(params.pointId)
  const router = useRouter()

  async function handleSubmit(data: PointFormData) {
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
      <PageHeader title="Байршил засварлах" showBack>
        <PageAction>
          <DiscardButton onClick={refetch} disabled={isUpdating || isLoading} />
          <SaveButton form="PointForm" isPending={isUpdating} disabled={isLoading} />
        </PageAction>
      </PageHeader>
      <PageCard
        title="Байршлын мэдээлэл"
        description="Энд байршлын мэдээлэлд өөрчлөлт оруулна уу. Дуусаад хадгалах дээр дараарай."
      >
        {isLoading ? (
          <PointFormSkeleton />
        ) : (
          <PointForm
            customerId={params.id}
            id="PointForm"
            defaultValues={data}
            isPending={isUpdating}
            onSubmit={handleSubmit}
          />
        )}
      </PageCard>
      <PageFooter>
        <DiscardButton onClick={refetch} disabled={isUpdating} />
        <SaveButton form="PointForm" isPending={isUpdating} />
      </PageFooter>
    </Page>
  )
}

export default EditCustomerPointPage
