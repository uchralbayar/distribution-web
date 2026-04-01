"use client"

import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { useGetProductById } from "@/features/products/product-detail/useGetProductById"
import ProductForm from "@/features/products/product-forms/product-form"
import { ProductFormData } from "@/features/products/product-forms/product-form-schema"
import ProductFormSkeleton from "@/features/products/product-forms/product-form-skeleton"
import { useUpdateProduct } from "@/features/products/update-product/useUpdateProduct"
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

const EditProductPage = ({ params }: IProps) => {
  const { isLoading, error, data, refetch } = useGetProductById(params.id)
  const { isUpdating, updateAsync } = useUpdateProduct(params.id)
  const router = useRouter()

  async function handleSubmit(data: ProductFormData) {
    try {
      await updateAsync({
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

  if (error) {
    throw new Error(error.message)
  }

  return (
    <Page className="mx-auto max-w-[30rem]">
      <PageHeader title="Бараа засварлах" showBack>
        <PageAction>
          <DiscardButton onClick={refetch} disabled={isUpdating || isLoading} />
          <SaveButton form="ProductForm" isPending={isUpdating} disabled={isLoading} />
        </PageAction>
      </PageHeader>
      <PageCard
        title="Барааны мэдээлэл"
        description="Энд барааны мэдээлэлд өөрчлөлт оруулна уу. Дуусаад хадгалах дээр дараарай."
      >
        {isLoading ? (
          <ProductFormSkeleton />
        ) : (
          <ProductForm
            data={{
              sku: data.sku,
              name: data.name,
              groupId: data.groupId,
              categoryId: data.categoryId,
              brandId: data.brandId,
              vendorId: data.vendorId,
              height: data.height.toString(),
              weight: data.weight.toString(),
              width: data.width.toString(),
              length: data.length.toString(),
            }}
            isPending={isUpdating}
            onSubmit={handleSubmit}
          />
        )}
      </PageCard>
      <PageFooter>
        <DiscardButton onClick={refetch} disabled={isUpdating} />
        <SaveButton form="ProductForm" isPending={isUpdating} />
      </PageFooter>
    </Page>
  )
}
export default EditProductPage
