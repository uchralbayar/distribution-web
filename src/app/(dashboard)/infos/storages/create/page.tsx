"use client"

import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { StorageForm } from "@/modules/masterdata/storages/components/storage-form"
import { StorageFormData } from "@/modules/masterdata/storages/components/storage-form/schema"
import { useCreateStorage } from "@/modules/masterdata/storages/hooks/useCreateStorage"
import { SaveButton } from "@/shared/buttons/save-button"
import { Page } from "@/shared/page"
import { PageAction } from "@/shared/page-action"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"
import { PageFooter } from "@/shared/page-footer"
import { PageHeader } from "@/shared/page-header"
import { useRouter } from "next/navigation"

export default function CreateStoragePage() {
  const { isPending, mutateAsync } = useCreateStorage()
  const router = useRouter()

  async function handleSubmit(data: StorageFormData) {
    try {
      await mutateAsync(data)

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
      <PageHeader title="Шинэ байршил үүсгэх" showBack>
        <PageAction>
          <SaveButton form="StorageForm" isPending={isPending} />
        </PageAction>
      </PageHeader>
      <PageContent>
        <PageCard
          title="Байршлын мэдээлэл"
          description="Энд шинэ байршлын мэдээлэл оруулна уу. Дуусаад хадгалах дээр дараарай."
        >
          <StorageForm id="StorageForm" isPending={isPending} onSubmit={handleSubmit} />
        </PageCard>
      </PageContent>
      <PageFooter>
        <SaveButton form="StorageForm" isPending={isPending} />
      </PageFooter>
    </Page>
  )
}
