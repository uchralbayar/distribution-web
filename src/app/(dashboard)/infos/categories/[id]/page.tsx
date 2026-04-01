"use client"

import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { CategoryForm } from "@/features/infos/categories/components/category-form"
import { CategoryFormData } from "@/features/infos/categories/components/category-form/schema"
import CategoryFormSkeleton from "@/features/infos/categories/components/category-form/skeleton"
import { useGetCategoryById } from "@/features/infos/categories/hooks/useGetCategoryById"
import { useUpdateCategory } from "@/features/infos/categories/hooks/useUpdateBrand"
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

const EditCategoryPage = ({ params }: IProps) => {
  const { isLoading, error, data, refetch } = useGetCategoryById(params.id)
  const { isUpdating, updateAsync } = useUpdateCategory(params.id)
  const router = useRouter()

  async function handleSubmit(data: CategoryFormData) {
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
      <PageHeader title="Ангилал засварлах" showBack>
        <PageAction>
          <DiscardButton onClick={refetch} disabled={isUpdating || isLoading} />
          <SaveButton form="CategoryForm" isPending={isUpdating} disabled={isLoading} />
        </PageAction>
      </PageHeader>
      <PageCard
        title="Ангиллын мэдээлэл"
        description="Энд ангиллын мэдээлэлд өөрчлөлт оруулна уу. Дуусаад хадгалах дээр дараарай."
      >
        {isLoading ? (
          <CategoryFormSkeleton />
        ) : (
          <CategoryForm
            id="CategoryForm"
            defaultValues={data}
            isPending={isUpdating}
            onSubmit={handleSubmit}
          />
        )}
      </PageCard>
      <PageFooter>
        <DiscardButton onClick={refetch} disabled={isUpdating} />
        <SaveButton form="CategoryForm" isPending={isUpdating} />
      </PageFooter>
    </Page>
  )
}

export default EditCategoryPage
