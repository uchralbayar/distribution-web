"use client"

import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { CategoryForm } from "@/features/infos/categories/components/category-form"
import { CategoryFormData } from "@/features/infos/categories/components/category-form/schema"
import { useCreateCategory } from "@/features/infos/categories/hooks/useCreateCategory"
import { SaveButton } from "@/shared/buttons/save-button"
import { Page } from "@/shared/page"
import { PageAction } from "@/shared/page-action"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"
import { PageFooter } from "@/shared/page-footer"
import { PageHeader } from "@/shared/page-header"
import { useRouter } from "next/navigation"

const CreateCategoryPage = () => {
  const { isCreating, createAsync } = useCreateCategory()
  const router = useRouter()

  async function handleSubmit(data: CategoryFormData) {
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
      <PageHeader title="Шинэ ангилал үүсгэх" showBack>
        <PageAction>
          <SaveButton form="CategoryForm" isPending={isCreating} />
        </PageAction>
      </PageHeader>
      <PageContent>
        <PageCard
          title="Ангиллын мэдээлэл"
          description="Энд шинэ ангиллын мэдээлэл оруулна уу. Дуусаад хадгалах дээр дараарай."
        >
          <CategoryForm id="CategoryForm" isPending={isCreating} onSubmit={handleSubmit} />
        </PageCard>
      </PageContent>
      <PageFooter>
        <SaveButton form="CategoryForm" isPending={isCreating} />
      </PageFooter>
    </Page>
  )
}
export default CreateCategoryPage
