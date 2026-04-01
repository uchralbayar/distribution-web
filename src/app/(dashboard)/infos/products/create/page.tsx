"use client"

import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { useCreateProduct } from "@/features/products/create-product/useCreateProduct"
import ProductForm from "@/features/products/product-forms/product-form"
import { ProductFormData } from "@/features/products/product-forms/product-form-schema"
import { SaveButton } from "@/shared/buttons/save-button"
import { Page } from "@/shared/page"
import { PageAction } from "@/shared/page-action"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"
import { PageFooter } from "@/shared/page-footer"
import { PageHeader } from "@/shared/page-header"
import { useRouter } from "next/navigation"

const CreateProductPage = () => {
  const { isCreating, createAsync } = useCreateProduct()
  const router = useRouter()

  async function handleSubmit(data: ProductFormData) {
    try {
      await createAsync({
        sku: data.sku,
        name: data.name,
        groupId: data.groupId,
        categoryId: data.categoryId,
        brandId: data.brandId,
        vendorId: data.vendorId,
        height: Number(data.height),
        weight: Number(data.weight),
        width: Number(data.width),
        length: Number(data.length),
      })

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
      <PageHeader title="Шинэ бараа үүсгэх" showBack>
        <PageAction>
          <SaveButton form="ProductForm" isPending={isCreating} />
        </PageAction>
      </PageHeader>
      <PageContent>
        <PageCard
          title="Барааны мэдээлэл"
          description="Энд шинэ барааны мэдээлэл оруулна уу. Дуусаад хадгалах дээр дараарай."
        >
          <ProductForm isPending={isCreating} onSubmit={handleSubmit} />
        </PageCard>
      </PageContent>
      <PageFooter>
        <SaveButton form="ProductForm" isPending={isCreating} />
      </PageFooter>
    </Page>
  )
}
export default CreateProductPage
