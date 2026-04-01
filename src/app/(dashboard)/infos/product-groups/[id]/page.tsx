"use client"

import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { ProductGroupForm } from "@/features/infos/product-groups/components/product-group-form"
import { ProductGroupFormData } from "@/features/infos/product-groups/components/product-group-form/schema"
import ProductGroupFormSkeleton from "@/features/infos/product-groups/components/product-group-form/skeleton"
import { useGetProductGroupById } from "@/features/infos/product-groups/hooks/useGetProductGroupById"
import { useUpdateProductGroup } from "@/features/infos/product-groups/hooks/useUpdateProductGroup"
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

const EditProductGroupPage = ({ params }: IProps) => {
  const { isLoading, error, data, refetch } = useGetProductGroupById(params.id)
  const { isUpdating, updateAsync } = useUpdateProductGroup(params.id)
  const router = useRouter()

  async function handleSubmit(data: ProductGroupFormData) {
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
      <PageHeader title="Барааны бүлэг засварлах" showBack>
        <PageAction>
          <DiscardButton onClick={refetch} disabled={isUpdating || isLoading} />
          <SaveButton form="ProductGroupForm" isPending={isUpdating} disabled={isLoading} />
        </PageAction>
      </PageHeader>
      <PageCard
        title="Барааны бүлгийн мэдээлэл"
        description="Энд барааны бүлгийн мэдээлэлд өөрчлөлт оруулна уу. Дуусаад хадгалах дээр дараарай."
      >
        {isLoading ? (
          <ProductGroupFormSkeleton />
        ) : (
          <ProductGroupForm
            id="ProductGroupForm"
            defaultValues={data}
            isPending={isUpdating}
            onSubmit={handleSubmit}
          />
        )}
      </PageCard>
      <PageFooter>
        <DiscardButton onClick={refetch} disabled={isUpdating} />
        <SaveButton form="ProductGroupForm" isPending={isUpdating} />
      </PageFooter>
    </Page>
  )
}

export default EditProductGroupPage
