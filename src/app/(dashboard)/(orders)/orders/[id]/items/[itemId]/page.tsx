"use client"

import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import EditOrderItemForm from "@/modules/orders/orders/components/order-detail/product-list/edit-order-item/edit-order-item-form"
import { EditOrderItemRequest } from "@/modules/orders/orders/components/order-detail/product-list/edit-order-item/edit-order-item-form-schema"
import EditOrderItemFormSkeleton from "@/modules/orders/orders/components/order-detail/product-list/edit-order-item/edit-order-item-form-skeleton"
import { useEditOrderItem } from "@/modules/orders/orders/hooks/line-items/useEditOrderProduct"
import { useGetOrderItemById } from "@/modules/orders/orders/hooks/line-items/useGetOrderItemById"
import { DiscardButton } from "@/shared/buttons/discard-button"
import { SaveButton } from "@/shared/buttons/save-button"
import { Page } from "@/shared/page"
import { PageAction } from "@/shared/page-action"
import { PageCard } from "@/shared/page-card"
import { PageFooter } from "@/shared/page-footer"
import { PageHeader } from "@/shared/page-header"
import { useRouter } from "next/navigation"

interface IProps {
  params: { id: string; itemId: string }
}

const EditOrderItemPage = ({ params }: IProps) => {
  const router = useRouter()
  const { isLoading, error, data, refetch } = useGetOrderItemById(params.id, params.itemId)
  const { isPending, mutateAsync } = useEditOrderItem(params.id, params.itemId)

  async function onSubmit(request: EditOrderItemRequest) {
    try {
      await mutateAsync(request)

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
          <DiscardButton onClick={refetch} disabled={isPending || isLoading} />
          <SaveButton form="EditOrderItemForm" isPending={isPending} disabled={isLoading} />
        </PageAction>
      </PageHeader>
      <PageCard
        title="Барааны мэдээлэл"
        description="Энд тухайн барааны мэдээлэлд өөрчлөлт оруулна уу. Дуусаад хадгалах дээр дараарай."
      >
        {isLoading ? (
          <EditOrderItemFormSkeleton />
        ) : (
          <EditOrderItemForm
            item={{ barcodeId: data?.barcodeId!, quantity: data?.quantity! }}
            isPending={isPending}
            onSubmit={onSubmit}
          />
        )}
      </PageCard>
      <PageFooter>
        <DiscardButton onClick={refetch} disabled={isPending} />
        <SaveButton form="EditOrderItemForm" isPending={isPending} />
      </PageFooter>
    </Page>
  )
}

export default EditOrderItemPage
