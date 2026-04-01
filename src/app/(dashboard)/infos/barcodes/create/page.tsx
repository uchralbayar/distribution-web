"use client"

import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import BarcodeForm from "@/features/barcodes/barcode-forms/barcode-form"
import { BarcodeFormData } from "@/features/barcodes/barcode-forms/barcode-form-schema"
import { useCreateBarcode } from "@/features/barcodes/create-barcode/useCreateBarcode"
import { SaveButton } from "@/shared/buttons/save-button"
import { Page } from "@/shared/page"
import { PageAction } from "@/shared/page-action"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"
import { PageFooter } from "@/shared/page-footer"
import { PageHeader } from "@/shared/page-header"
import { useRouter } from "next/navigation"

const CreateBarcodePage = () => {
  const { isCreating, createAsync } = useCreateBarcode()
  const router = useRouter()

  async function handleSubmit(data: BarcodeFormData) {
    try {
      await createAsync({
        barcode: data.barcode,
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

  return (
    <Page className="mx-auto max-w-[28rem]">
      <PageHeader title="Шинэ баркод бүртгэх" showBack>
        <PageAction>
          <SaveButton form="BarcodeForm" isPending={isCreating} />
        </PageAction>
      </PageHeader>
      <PageContent>
        <PageCard
          title="Баркодын мэдээлэл"
          description="Энд шинэ баркодын мэдээлэл оруулна уу. Дуусаад хадгалах дээр дараарай."
        >
          <BarcodeForm isPending={isCreating} onSubmit={handleSubmit} />
        </PageCard>
      </PageContent>
      <PageFooter>
        <SaveButton form="BarcodeForm" isPending={isCreating} />
      </PageFooter>
    </Page>
  )
}
export default CreateBarcodePage
