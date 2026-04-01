"use client"

import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { BrandForm } from "@/features/infos/brands/components/brand-form"
import { BrandFormData } from "@/features/infos/brands/components/brand-form/schema"
import { useCreateBrand } from "@/features/infos/brands/hooks/useCreateBrand"
import { SaveButton } from "@/shared/buttons/save-button"
import { Page } from "@/shared/page"
import { PageAction } from "@/shared/page-action"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"
import { PageFooter } from "@/shared/page-footer"
import { PageHeader } from "@/shared/page-header"
import { useRouter } from "next/navigation"

const CreateBrandPage = () => {
  const { isCreating, createAsync } = useCreateBrand()
  const router = useRouter()

  async function handleSubmit(data: BrandFormData) {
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
      <PageHeader title="Шинэ бренд үүсгэх" showBack>
        <PageAction>
          <SaveButton form="BrandForm" isPending={isCreating} />
        </PageAction>
      </PageHeader>
      <PageContent>
        <PageCard
          title="Бренд мэдээлэл"
          description="Энд шинэ брендийн мэдээлэл оруулна уу. Дуусаад хадгалах дээр дараарай."
        >
          <BrandForm id="BrandForm" isPending={isCreating} onSubmit={handleSubmit} />
        </PageCard>
      </PageContent>
      <PageFooter>
        <SaveButton form="BrandForm" isPending={isCreating} />
      </PageFooter>
    </Page>
  )
}
export default CreateBrandPage
