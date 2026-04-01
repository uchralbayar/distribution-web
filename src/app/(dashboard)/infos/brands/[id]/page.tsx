"use client"

import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { BrandForm } from "@/features/infos/brands/components/brand-form"
import { BrandFormData } from "@/features/infos/brands/components/brand-form/schema"
import BrandFormSkeleton from "@/features/infos/brands/components/brand-form/skeleton"
import { useGetBrandById } from "@/features/infos/brands/hooks/useGetBrandById"
import { useUpdateBrand } from "@/features/infos/brands/hooks/useUpdateBrand"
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

const EditBrandPage = ({ params }: IProps) => {
  const { isLoading, error, data, refetch } = useGetBrandById(params.id)
  const { isUpdating, updateAsync } = useUpdateBrand(params.id)
  const router = useRouter()

  async function handleSubmit(data: BrandFormData) {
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
      <PageHeader title="Бренд засварлах" showBack>
        <PageAction>
          <DiscardButton onClick={refetch} disabled={isUpdating || isLoading} />
          <SaveButton form="BrandForm" isPending={isUpdating} disabled={isLoading} />
        </PageAction>
      </PageHeader>
      <PageCard
        title="Брендийн мэдээлэл"
        description="Энд брендийн мэдээлэлд өөрчлөлт оруулна уу. Дуусаад хадгалах дээр дараарай."
      >
        {isLoading ? (
          <BrandFormSkeleton />
        ) : (
          <BrandForm id="BrandForm" defaultValues={data} isPending={isUpdating} onSubmit={handleSubmit} />
        )}
      </PageCard>
      <PageFooter>
        <DiscardButton onClick={refetch} disabled={isUpdating} />
        <SaveButton form="BrandForm" isPending={isUpdating} />
      </PageFooter>
    </Page>
  )
}

export default EditBrandPage
