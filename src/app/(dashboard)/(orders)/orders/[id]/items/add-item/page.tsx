"use client"

import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import AddOrderItemForm from "@/modules/orders/orders/components/order-detail/product-list/add-order-item/add-order-item-form"
import { AddOrderItemRequest } from "@/modules/orders/orders/components/order-detail/product-list/add-order-item/add-order-item-form-schema"
import { useAddOrderItem } from "@/modules/orders/orders/hooks/line-items/useAddOrderItem"
import { SaveButton } from "@/shared/buttons/save-button"
import { Page } from "@/shared/page"
import { PageAction } from "@/shared/page-action"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"
import { PageFooter } from "@/shared/page-footer"
import { PageHeader } from "@/shared/page-header"
import { useRouter } from "next/navigation"

interface IProps {
  params: { id: string }
}

const AddOrderItemPage = ({ params }: IProps) => {
  const router = useRouter()
  const { isPending, mutateAsync } = useAddOrderItem(params.id)

  async function onSubmit(request: AddOrderItemRequest) {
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

  return (
    <Page className="mx-auto max-w-[28rem]">
      <PageHeader title="Захиалгад бараа нэмэх" showBack>
        <PageAction>
          <SaveButton form="AddOrderItemForm" isPending={isPending} />
        </PageAction>
      </PageHeader>
      <PageContent>
        <PageCard
          title="Барааны мэдээлэл"
          description="Энд барааны мэдээлэл оруулна уу. Дуусаад хадгалах дээр дарна уу."
        >
          <AddOrderItemForm isPending={isPending} onSubmit={onSubmit} />
        </PageCard>
      </PageContent>
      <PageFooter>
        <SaveButton form="AddOrderItemForm" isPending={isPending} />
      </PageFooter>
    </Page>
  )
}
export default AddOrderItemPage
