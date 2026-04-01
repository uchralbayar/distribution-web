"use client"

import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { useGetBarcodeById } from "@/features/barcodes/barcode-detail/useGetBarcodeById"
import BarcodeForm from "@/features/barcodes/barcode-forms/barcode-form"
import { BarcodeFormData } from "@/features/barcodes/barcode-forms/barcode-form-schema"
import BarcodeFormSkeleton from "@/features/barcodes/barcode-forms/barcode-form-skeleton"
import { useUpdateBarcode } from "@/features/barcodes/update-barcode/useUpdateBarcode"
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

const EditBarcodePage = ({ params }: IProps) => {
  const { isLoading, error, data, refetch } = useGetBarcodeById(params.id)
  const { isUpdating, updateAsync } = useUpdateBarcode(params.id)
  const router = useRouter()

  async function handleSubmit(data: BarcodeFormData) {
    try {
      await updateAsync({
        name: data.name,
        productId: data.productId,
        quantity: Number(data.quantity),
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
      <PageHeader title="Баркод засварлах" showBack>
        <PageAction>
          <DiscardButton onClick={refetch} disabled={isUpdating || isLoading} />
          <SaveButton form="BarcodeForm" isPending={isUpdating} disabled={isLoading} />
        </PageAction>
      </PageHeader>
      <PageCard
        title="Баркодын мэдээлэл"
        description="Энд баркодын мэдээлэлд өөрчлөлт оруулна уу. Дуусаад хадгалах дээр дараарай."
      >
        {isLoading ? (
          <BarcodeFormSkeleton />
        ) : (
          <BarcodeForm
            data={{
              barcode: data.id,
              name: data.name,
              productId: data.productId,
              quantity: data.quantity.toString(),
            }}
            isPending={isUpdating}
            onSubmit={handleSubmit}
          />
        )}
      </PageCard>
      <PageFooter>
        <DiscardButton onClick={refetch} disabled={isUpdating} />
        <SaveButton form="BarcodeForm" isPending={isUpdating} />
      </PageFooter>
    </Page>
  )
}
export default EditBarcodePage
