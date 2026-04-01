"use client"

import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { CustomerGroupForm } from "@/features/infos/customer-groups/components/customer-group-form"
import { CustomerGroupFormData } from "@/features/infos/customer-groups/components/customer-group-form/schema"
import CustomerGroupFormSkeleton from "@/features/infos/customer-groups/components/customer-group-form/skeleton"
import { useGetCustomerGroupById } from "@/features/infos/customer-groups/hooks/useGetCustomerGroupById"
import { useUpdateCustomerGroup } from "@/features/infos/customer-groups/hooks/useUpdateCustomerGroup"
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

const EditCustomerGroupPage = ({ params }: IProps) => {
  const { isLoading, error, data, refetch } = useGetCustomerGroupById(params.id)
  const { isUpdating, updateAsync } = useUpdateCustomerGroup(params.id)
  const router = useRouter()

  async function handleSubmit(data: CustomerGroupFormData) {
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
      <PageHeader title="Харилцагчийн бүлэг засварлах" showBack>
        <PageAction>
          <DiscardButton onClick={refetch} disabled={isUpdating || isLoading} />
          <SaveButton form="CustomerGroupForm" isPending={isUpdating} disabled={isLoading} />
        </PageAction>
      </PageHeader>
      <PageCard
        title="Харилцагчийн бүлгийн мэдээлэл"
        description="Энд харилцагчийн бүлгийн мэдээлэлд өөрчлөлт оруулна уу. Дуусаад хадгалах дээр дараарай."
      >
        {isLoading ? (
          <CustomerGroupFormSkeleton />
        ) : (
          <CustomerGroupForm
            id="CustomerGroupForm"
            defaultValues={data}
            isPending={isUpdating}
            onSubmit={handleSubmit}
          />
        )}
      </PageCard>
      <PageFooter>
        <DiscardButton onClick={refetch} disabled={isUpdating} />
        <SaveButton form="CustomerGroupForm" isPending={isUpdating} />
      </PageFooter>
    </Page>
  )
}

export default EditCustomerGroupPage
