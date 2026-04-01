"use client"

import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { CustomerGroupForm } from "@/features/infos/customer-groups/components/customer-group-form"
import { CustomerGroupFormData } from "@/features/infos/customer-groups/components/customer-group-form/schema"
import { useCreateCustomerGroup } from "@/features/infos/customer-groups/hooks/useCreateCustomerGroup"
import { SaveButton } from "@/shared/buttons/save-button"
import { Page } from "@/shared/page"
import { PageAction } from "@/shared/page-action"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"
import { PageFooter } from "@/shared/page-footer"
import { PageHeader } from "@/shared/page-header"
import { useRouter } from "next/navigation"

const CreateCustomerGroupPage = () => {
  const { isCreating, createAsync } = useCreateCustomerGroup()
  const router = useRouter()

  async function handleSubmit(data: CustomerGroupFormData) {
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
      <PageHeader title="Шинэ харилцагчийн бүлэг үүсгэх" showBack>
        <PageAction>
          <SaveButton form="CustomerGroupForm" isPending={isCreating} />
        </PageAction>
      </PageHeader>
      <PageContent>
        <PageCard
          title="Харилцагчийн бүлгийн мэдээлэл"
          description="Энд шинэ харилцагчийн бүлгийн мэдээлэл оруулна уу. Дуусаад хадгалах дээр дараарай."
        >
          <CustomerGroupForm id="CustomerGroupForm" isPending={isCreating} onSubmit={handleSubmit} />
        </PageCard>
      </PageContent>
      <PageFooter>
        <SaveButton form="CustomerGroupForm" isPending={isCreating} />
      </PageFooter>
    </Page>
  )
}
export default CreateCustomerGroupPage
