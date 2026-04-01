"use client"

import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { LocationForm } from "@/features/infos/locations/components/location-form/location-form"
import { LocationFormData } from "@/features/infos/locations/components/location-form/location-form-schema"
import { useCreateLocation } from "@/features/infos/locations/hooks/useCreateLocation"
import { SaveButton } from "@/shared/buttons/save-button"
import { Page } from "@/shared/page"
import { PageAction } from "@/shared/page-action"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"
import { PageFooter } from "@/shared/page-footer"
import { PageHeader } from "@/shared/page-header"
import { useRouter } from "next/navigation"

const CreateLocationPage = () => {
  const { isCreating, createAsync } = useCreateLocation()
  const router = useRouter()

  async function handleSubmit(data: LocationFormData) {
    try {
      if (data.objectType == 0) {
        await createAsync({
          ...data,
          pointId: null,
        })
      } else {
        await createAsync({
          ...data,
          customerId: null,
        })
      }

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
          <SaveButton form="LocationForm" isPending={isCreating} />
        </PageAction>
      </PageHeader>
      <PageContent>
        <PageCard
          title="Байршлын мэдээлэл"
          description="Энд шинэ байршлын мэдээлэл оруулна уу. Дуусаад хадгалах дээр дараарай."
        >
          <LocationForm id="LocationForm" isPending={isCreating} onSubmit={handleSubmit} />
        </PageCard>
      </PageContent>
      <PageFooter>
        <SaveButton form="LocationForm" isPending={isCreating} />
      </PageFooter>
    </Page>
  )
}
export default CreateLocationPage
