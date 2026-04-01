"use client"

import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { ProductGroupForm } from "@/features/infos/product-groups/components/product-group-form"
import { ProductGroupFormData } from "@/features/infos/product-groups/components/product-group-form/schema"
import { useCreateProductGroup } from "@/features/infos/product-groups/hooks/useCreateProductGroup"
import { SaveButton } from "@/shared/buttons/save-button"
import { Page } from "@/shared/page"
import { PageAction } from "@/shared/page-action"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"
import { PageFooter } from "@/shared/page-footer"
import { PageHeader } from "@/shared/page-header"
import { useRouter } from "next/navigation"

const CreateProductGroupPage = () => {
  const { isCreating, createAsync } = useCreateProductGroup()
  const router = useRouter()

  async function handleSubmit(data: ProductGroupFormData) {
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
      <PageHeader title="Шинэ барааны бүлэг үүсгэх" showBack>
        <PageAction>
          <SaveButton form="ProductGroupForm" isPending={isCreating} />
        </PageAction>
      </PageHeader>
      <PageContent>
        <PageCard
          title="Барааны бүлгийн мэдээлэл"
          description="Энд шинэ барааны бүлгийн мэдээлэл оруулна уу. Дуусаад хадгалах дээр дараарай."
        >
          <ProductGroupForm id="ProductGroupForm" isPending={isCreating} onSubmit={handleSubmit} />
        </PageCard>
      </PageContent>
      <PageFooter>
        <SaveButton form="ProductGroupForm" isPending={isCreating} />
      </PageFooter>
    </Page>
  )
}
export default CreateProductGroupPage
