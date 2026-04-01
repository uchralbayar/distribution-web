"use client"

import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { useCreateStorageDistance } from "@/modules/calculations/storage-distance/create-storage-distance/useCreateStorageDistance"
import StorageDistanceForm from "@/modules/calculations/storage-distance/storage-distance-forms/storage-distance-form"
import { StorageDistanceFormData } from "@/modules/calculations/storage-distance/storage-distance-forms/storage-distance-form-schema"
import { SaveButton } from "@/shared/buttons/save-button"
import { Page } from "@/shared/page"
import { PageAction } from "@/shared/page-action"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"
import { PageFooter } from "@/shared/page-footer"
import { PageHeader } from "@/shared/page-header"
import { useRouter } from "next/navigation"

const CreateStorageDistancePage = () => {
  const { isCreating, createAsync } = useCreateStorageDistance()
  const router = useRouter()

  async function handleSubmit(data: StorageDistanceFormData) {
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
      <PageHeader title="Шинэ байршил хоорондын зай үүсгэх" showBack>
        <PageAction>
          <SaveButton form="StorageDistanceForm" isPending={isCreating} />
        </PageAction>
      </PageHeader>
      <PageContent>
        <PageCard
          title="Байршил хоорондын зайны мэдээлэл"
          description="Энд тухайн байршил хоорондын зайны мэдээлэл оруулна уу. Дуусаад хадгалах дээр дарна уу."
        >
          <StorageDistanceForm isPending={isCreating} onSubmit={handleSubmit} />
        </PageCard>
      </PageContent>
      <PageFooter>
        <SaveButton form="StorageDistanceForm" isPending={isCreating} />
      </PageFooter>
    </Page>
  )
}
export default CreateStorageDistancePage
